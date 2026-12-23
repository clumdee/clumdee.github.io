import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategorySlug } from '../config/site';

export type PostEntry = CollectionEntry<'posts'>;

export async function getAllPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getAllPosts();
  return posts.filter((p) => !p.data.hiddenFromList);
}

export async function getPostsByCategory(category: CategorySlug): Promise<PostEntry[]> {
  const posts = await getPublishedPosts();
  return posts.filter((p) => p.data.category === category);
}

export function getPostUrl(post: PostEntry): string {
  if (post.data.customPath) {
    return '/' + post.data.customPath.replace(/^\/+/, '');
  }
  return `/${post.data.category}/${post.data.slug}`;
}

export function formatDate(date: Date, style: 'short' | 'long' = 'short'): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Estimate reading time for mixed English + Thai content.
 * Strips HTML tags and fenced code blocks' noise while still counting code lightly.
 */
export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const plain = body
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, (m) => ' ' + m.slice(0, 400) + ' ')
    .trim();

  const thaiChars = (plain.match(/[\u0E00-\u0E7F]/g) || []).length;
  const latinWords = plain
    .replace(/[\u0E00-\u0E7F]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  // ~900 Thai chars/min, ~210 English words/min
  const minutes = thaiChars / 900 + latinWords / 210;
  return Math.max(1, Math.round(minutes));
}
