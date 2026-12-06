import { expect, test } from '@playwright/test';
import { readBuiltSite } from './built-site';

/**
 * No page may overflow horizontally, at any width: not the page itself, not an element past the
 * edge of the screen (even one a parent clips, which the page's own scroll cannot reveal), and no
 * box whose content is wider than itself — a plaque, a pill, a card, a heading.
 */

interface OverflowReport {
  /** Pixels the page scrolls sideways. */
  readonly pageScroll: number;
  /** Elements reaching past the left or right edge of the viewport. */
  readonly outside: readonly string[];
  /** Elements whose content is wider than their own box. */
  readonly spilling: readonly string[];
}

// Runs in the page: serialized by Playwright, so it may only use what it declares itself.
function findOverflows(): OverflowReport {
  const TOLERANCE = 1;
  const viewport = document.documentElement.clientWidth;

  const describe = (element: Element): string => {
    const classes = [...element.classList].filter((name) => !name.startsWith('astro-'));
    const text = (element.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 48);
    const name = element.tagName.toLowerCase() + classes.map((c) => `.${c}`).join('');
    return text ? `${name} "${text}"` : name;
  };

  // Not drawn, or hidden on purpose (visually hidden labels, the skip link until focused).
  const concealed = (element: Element): boolean => {
    for (let node: Element | null = element; node; node = node.parentElement) {
      if (node.matches('.visually-hidden, .skip-link')) return true;
      const style = getComputedStyle(node);
      if (style.display === 'none' || style.visibility === 'hidden') return true;
      if (style.clipPath.startsWith('inset(50%')) return true;
    }
    return false;
  };

  const elements = [...document.body.querySelectorAll('*')].filter(
    (element) =>
      !(element instanceof SVGElement && !(element instanceof SVGSVGElement)) &&
      !concealed(element),
  );

  // Keep the outermost offenders: the box that overflows, not each of its children.
  const outermost = (flagged: Element[]): string[] => {
    const set = new Set(flagged);
    return flagged
      .filter((element) => {
        for (let parent = element.parentElement; parent; parent = parent.parentElement) {
          if (set.has(parent)) return false;
        }
        return true;
      })
      .map(describe);
  };

  // Keep the innermost offenders: the box whose own content is too wide.
  const innermost = (flagged: Element[]): string[] =>
    flagged
      .filter((element) => !flagged.some((other) => other !== element && element.contains(other)))
      .map(describe);

  const outside = elements.filter((element) => {
    const box = element.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return false;
    return box.left < -TOLERANCE || box.right > viewport + TOLERANCE;
  });

  const spilling = elements.filter((element) => {
    if (!(element instanceof HTMLElement) || element.clientWidth === 0) return false;
    const style = getComputedStyle(element);
    if (style.display === 'inline' || style.display === 'contents') return false;
    // Scroll containers and ellipses are meant to hold more than they show.
    if (/(auto|scroll)/.test(style.overflowX) || style.textOverflow === 'ellipsis') return false;
    return element.scrollWidth > element.clientWidth + TOLERANCE;
  });

  return {
    pageScroll: Math.max(0, document.documentElement.scrollWidth - viewport),
    outside: outermost(outside),
    spilling: innermost(spilling),
  };
}

const { pages } = readBuiltSite();

for (const path of pages) {
  test(`${path} fits the width`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status(), 'page served').toBeLessThan(path.endsWith('404.html') ? 500 : 400);
    await page.evaluate(() => document.fonts.ready);

    const report = await page.evaluate(findOverflows);

    expect.soft(report.pageScroll, 'the page scrolls sideways').toBe(0);
    expect.soft(report.outside, 'elements past the edge of the screen').toEqual([]);
    expect.soft(report.spilling, 'content wider than its box').toEqual([]);
  });
}
