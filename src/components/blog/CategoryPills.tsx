import React, {type ReactNode} from 'react';
import Tag from '@theme/Tag';

import type {PostItem} from './types';
import styles from './styles.module.css';

export default function CategoryPills({
  items,
}: {
  items: readonly PostItem[];
}): ReactNode {
  const tags = new Map<
    string,
    {label: string; permalink: string; description?: string}
  >();

  for (const item of items) {
    for (const tag of item.content.metadata.tags) {
      if (!tags.has(tag.permalink)) {
        tags.set(tag.permalink, {
          label: tag.label,
          permalink: tag.permalink,
          description: tag.description,
        });
      }
    }
  }

  if (tags.size === 0) {
    return null;
  }

  return (
    <section className={styles.categories}>
      <h2 className={styles.sectionLabel}>Tags</h2>
      <div className={styles.pills}>
        {[...tags.values()].map((tag) => (
          <Tag
            key={tag.permalink}
            label={tag.label}
            permalink={tag.permalink}
            description={tag.description}
          />
        ))}
      </div>
    </section>
  );
}
