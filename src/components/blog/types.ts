import type {Props} from '@theme/BlogListPage';

export type PostItem = Props['items'][number];

export type PostData = {
  title: string;
  description: string;
  permalink: string;
  readingTime?: number;
  date: string;
  authors: PostItem['content']['metadata']['authors'];
  tags: PostItem['content']['metadata']['tags'];
};

export function isEmphasis(item: PostItem): boolean {
  return Boolean(
    (item.content.frontMatter as {emphasis?: boolean}).emphasis,
  );
}

export function getPostData(item: PostItem): PostData {
  const {metadata} = item.content;
  return {
    title: metadata.title,
    description: metadata.description,
    permalink: metadata.permalink,
    readingTime: metadata.readingTime,
    date: metadata.date,
    authors: metadata.authors,
    tags: metadata.tags,
  };
}
