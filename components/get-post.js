import fs from 'fs';
import { serialize } from 'next-mdx-remote/serialize';
import path from 'path';
import matter from 'gray-matter';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypePrettyCodeOptions from '../lib/rehype-pretty-code';
import remarkPostBody from '../lib/remark-post-body';
import { parsePostDateRaw } from '../lib/sort-posts';

const DATE_FORMAT = { year: 'numeric', month: 'long', day: 'numeric' };

const readPost = (slug) => {
  const fileName = path.join(process.cwd(), 'posts', slug, 'index.mdx');
  const { data, content } = matter(fs.readFileSync(fileName, 'utf8'));

  if (!data.title || !data.date || !data.categories || !data.description) {
    throw new Error(`Post ${fileName} is invalid`);
  }

  // Frontmatter uses DD/MM/YYYY (e.g. 25/06/2026)
  const formatDate = (dateStr) => {
    const date = parsePostDateRaw(dateStr);
    if (date.getTime() === 0) {
      throw new Error(`Invalid date in post ${fileName}: ${dateStr}`);
    }
    return date.toLocaleDateString('en-US', DATE_FORMAT);
  };

  const metadata = {
    ...data,
    date: formatDate(data.date),
    dateRaw: data.date,
  };

  if (data.updated) {
    metadata.updated = formatDate(data.updated);
    metadata.updatedRaw = data.updated;
  }

  return { metadata, content };
};

/** Metadata for post lists. Leaves out the body and FAQ to keep pages small. */
export const getPostSummary = (slug) => {
  const { metadata } = readPost(slug);
  const summary = { ...metadata };
  delete summary.faq;

  return { folderName: slug, post: { metadata: summary } };
};

const getPost = async (slug) => {
  const { metadata, content } = readPost(slug);

  const mdxSource = await serialize(content, {
    blockJS: false,
    mdxOptions: {
      remarkPlugins: [remarkGfm, remarkPostBody],
      rehypePlugins: [[rehypePrettyCode, rehypePrettyCodeOptions]],
    },
  });

  return { folderName: slug, mdxSource, metadata };
};

export default getPost;
