import React, {type ReactNode} from 'react';

import RecentPostItem from './RecentPostItem';
import type {PostItem} from './types';
import styles from './styles.module.css';

export default function RecentPostsSection({
  items,
}: {
  items: PostItem[];
}): ReactNode {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className={styles.history}>
      <h2 className={styles.sectionLabel}>Últimas publicações</h2>
      <div className={styles.historyList}>
        {items.map((item) => (
          <RecentPostItem
            key={item.content.metadata.permalink}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}
