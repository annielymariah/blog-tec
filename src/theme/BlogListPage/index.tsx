import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import type {Props} from '@theme/BlogListPage';

import {
  CategoryPills,
  HighlightsSection,
  RecentPostsSection,
  isEmphasis,
  styles,
} from '@site/src/components/blog';

function BlogListPageMetadata(props: Props): ReactNode {
  const {metadata} = props;
  const {
    siteConfig: {title: siteTitle},
  } = useDocusaurusContext();
  const {blogDescription, blogTitle, permalink} = metadata;
  const isBlogOnlyMode = permalink === '/';
  const title = isBlogOnlyMode ? siteTitle : blogTitle;

  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function HomeContent({items, metadata, sidebar}: Props): ReactNode {
  const highlights = items.filter(isEmphasis);
  const recentPosts = items.filter((item) => !isEmphasis(item));

  if (items.length === 0) {
    return (
      <BlogLayout sidebar={sidebar}>
        <p className={styles.empty}>Nenhuma publicação ainda.</p>
      </BlogLayout>
    );
  }

  return (
    <BlogLayout sidebar={sidebar}>
      <div className={styles.page}>
        <HighlightsSection items={highlights} />
        <CategoryPills items={items} />
        <RecentPostsSection items={recentPosts} />

        {metadata.totalPages > 1 && (
          <div className={styles.paginator}>
            <BlogListPaginator metadata={metadata} />
          </div>
        )}
      </div>
    </BlogLayout>
  );
}

export default function BlogListPage(props: Props): ReactNode {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <HomeContent {...props} />
    </HtmlClassNameProvider>
  );
}
