import type { CSSProperties } from "react";
import { Link } from "react-router";

export interface ViewTab<K extends string> {
  key: K;
  /** The tab's own address, so it can be shared, bookmarked and reached with Back (D-161). */
  to: string;
  name: string;
  count: string;
}

/**
 * The resource tabs of a subject or chapter page (D-161): PDF notes, Digital notes, Model papers,
 * Practice & tests. One row (four tabs make a 2 × 2 grid on phones, so names stay on one line);
 * each tab is a link that adds a history entry, and the
 * page keeps its scroll position so the tabs stay in view.
 */
export function ViewTabs<K extends string>({
  label,
  tabs,
  current,
}: {
  label: string;
  tabs: readonly ViewTab<K>[];
  current: K;
}) {
  return (
    <nav
      className={`view-tabs view-tabs--${tabs.length}`}
      aria-label={label}
      style={{ "--tabs": tabs.length } as CSSProperties}
    >
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          to={tab.to}
          preventScrollReset
          className="view-tabs__tab"
          aria-current={current === tab.key ? "page" : undefined}
        >
          <span className="view-tabs__name">{tab.name}</span>
          <span className="view-tabs__count">{tab.count}</span>
        </Link>
      ))}
    </nav>
  );
}

/** The first tab with something in it: where a page opens when its address names no tab. */
export function firstWithContent<K extends string>(order: readonly [K, boolean][], fallback: K): K {
  return order.find(([, has]) => has)?.[0] ?? fallback;
}
