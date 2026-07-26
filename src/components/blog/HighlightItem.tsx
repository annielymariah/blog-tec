import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import BlogAuthor from '@theme/Blog/Components/Author';
import Tag from '@theme/Tag';

import {getPostData, type PostItem} from './types';
import styles from './styles.module.css';

export default function HighlightItem({item}: {item: PostItem}): ReactNode {
  const post = getPostData(item);
  const tag = post.tags[0];
  const author = post.authors[0];

  return (
    <article className={styles.highlightItem}>
      <div className={styles.highlightBody}>
        {tag && (
          <span className={styles.tagSlot}>
            <Tag
              label={tag.label}
              permalink={tag.permalink}
              description={tag.description}
            />
          </span>
        )}
        <Link className={styles.highlightMain} to={post.permalink}>
          <h3 className={styles.highlightTitle}>{post.title}</h3>
          {post.description && (
            <p className={styles.highlightExcerpt}>{post.description}</p>
          )}
        </Link>
      </div>
      {author && (
        <BlogAuthor author={author} className={styles.highlightAuthor} />
      )}
    </article>
  );
}
