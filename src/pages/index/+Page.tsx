import { CardList } from '@/components/card.tsx';
import { Meta } from '@/components/layout.tsx';
import { PostCard } from '@/components/post-card.tsx';
import { UpcomingToggle } from '@/components/upcoming-toggle.tsx';
import { POSTS } from '@/posts.ts';

export default () => (
	<>
		<Meta title='blog' description='Writing about software engineering, Linux infrastructure, self-hosting, and embedded hardware.' />
		<h1>posts/</h1>
		<CardList>
			{POSTS.map(post => <PostCard key={post.slug} post={post} />)}
		</CardList>
		{POSTS.some(post => post.wip) && <UpcomingToggle />}
	</>
);
