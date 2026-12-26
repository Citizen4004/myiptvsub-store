import type { BlogPost } from './blogTypes';
import { POSTS_BATCH_1 } from './postsBatch1';
import { POSTS_BATCH_2 } from './postsBatch2';
import { POSTS_BATCH_3 } from './postsBatch3';
import { POSTS_BATCH_4 } from './postsBatch4';

export const ALL_BLOG_POSTS: readonly BlogPost[] = [
  ...POSTS_BATCH_1,
  ...POSTS_BATCH_2,
  ...POSTS_BATCH_3,
  ...POSTS_BATCH_4,
].sort((a, b) => a.priority - b.priority);

function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function getBlogPostWordCount(post: BlogPost): number {
  const chunks: string[] = [post.h1, post.takeaway];
  for (const sec of post.sections) {
    chunks.push(sec.heading);
    for (const p of sec.paragraphs) chunks.push(stripHtmlTags(p));
    if (sec.listItems) {
      for (const li of sec.listItems) chunks.push(stripHtmlTags(li));
    }
    if (sec.table) {
      chunks.push(...sec.table.headers.map(stripHtmlTags));
      for (const row of sec.table.rows) {
        chunks.push(...row.map(stripHtmlTags));
      }
    }
  }
  for (const faq of post.faqs) {
    chunks.push(faq.question, faq.answer);
  }
  chunks.push(post.coreCta.heading, post.coreCta.body);
  return chunks
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
}
