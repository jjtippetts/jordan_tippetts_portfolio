import { getCollection, type CollectionEntry } from 'astro:content';

export const categories = [
  { id: 'photography', title: 'Field notes', label: 'Photography', description: 'Birds, wildlife and observations from outside.', illustration: 'bird' },
  { id: 'recipes', title: 'The kitchen', label: 'Recipes', description: 'Recipes worth making again.', illustration: 'curry' },
  { id: 'woodworking', title: 'The workshop', label: 'Woodworking', description: 'Things made by hand and lessons along the way.', illustration: 'workshop' },
  { id: 'software', title: 'The lab', label: 'Software', description: 'Making useful things with code.', illustration: 'desk' },
  { id: 'adventures', title: 'Outdoors', label: 'Adventures', description: 'Trails, places and time spent outside.', illustration: 'mountain' },
  { id: 'journal', title: 'The journal', label: 'Journal', description: 'Thoughts, questions and things learned.', illustration: 'forest' },
] as const;

export type Post = CollectionEntry<'posts'>;
export const categoryFor = (id: Post['data']['category']) => categories.find((category) => category.id === id)!;
export async function publishedPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}
export const postUrl = (post: Post) => '/journal/' + post.id + '/';
export const topicUrl = (id: string) => '/topics/' + id + '/';
export const formatDate = (date: Date) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date);
