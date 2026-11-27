import matter from 'gray-matter';

// imported through vite, so the dev server reloads when posts change
const files = import.meta.glob<string>('/posts/*.md', { eager: true, query: '?raw', import: 'default' });

export const POSTS = Object.entries(files)
	.map(([file, source]) => {
		const { data, content } = matter(source);
		const slug = file.slice('/posts/'.length, -'.md'.length);
		// a work-in-progress post: its timestamp is when it's expected to be finished
		const wip = data.wip === true;
		return {
			slug,
			href: `/posts/${slug}`,
			title: wip ? `WIP: ${data.title}` : data.title as string,
			subtitle: data.subtitle as string,
			timestamp: data.timestamp as number,
			wip,
			minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
			content,
		};
	})
	.sort((a, b) => b.timestamp - a.timestamp);

export type Post = typeof POSTS[number];
