import React, {useState, type ReactNode} from 'react';
import clsx from 'clsx';

import HighlightItem from './HighlightItem';
import type {PostItem} from './types';
import styles from './styles.module.css';

export default function HighlightsSection({
  items,
}: {
  items: PostItem[];
}): ReactNode {
  const [open, setOpen] = useState(true);

  if (items.length === 0) {
    return null;
  }

  return (
    <section className={styles.highlights}>
      <button
        type="button"
        className={styles.highlightsToggle}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}>
        <h2 className={styles.highlightsHeading}>Destaques</h2>
        <span
          className={clsx(styles.chevron, open && styles.chevronOpen)}
          aria-hidden>
          ›
        </span>
      </button>

      {open && (
        <div className={styles.highlightsList}>
          {items.map((item) => (
            <HighlightItem
              key={item.content.metadata.permalink}
              item={item}
            />
          ))}
        </div>
      )}
    </section>
  );
}
