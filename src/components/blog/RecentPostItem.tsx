import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Tag from '@theme/Tag';

import {formatPostDate} from './formatPostDate';
import {formatReadingTime} from './formatReadingTime';
import {getPostData, type PostItem} from './types';
import styles from './styles.module.css';

export default function RecentPostItem({item}: {item: PostItem}): ReactNode {
  const post = getPostData(item);
  const tag = post.tags[0];
  const reading = formatReadingTime(post.readingTime);
  const formattedDate = formatPostDate(post.date);

  return (
    <div className={styles.historyItem}>
      <div className={styles.historyMain}>
        {tag && (
          <span className={styles.tagSlot}>
            <Tag
              label={tag.label}
              permalink={tag.permalink}
              description={tag.description}
            />
          </span>
        )}
        <Link className={styles.historyLink} to={post.permalink}>
          <h3 className={styles.historyTitle}>{post.title}</h3>
          {post.description && (
            <p className={styles.historyExcerpt}>{post.description}</p>
          )}
        </Link>
      </div>
      <Link className={styles.historyMeta} to={post.permalink}>
        <time className={styles.historyDate} dateTime={post.date}>
          {formattedDate}
        </time>
        {reading && <span className={styles.reading}>{reading}</span>}
      </Link>
    </div>
  );
}
