import { Card, CardList } from '@/components/card.tsx';
import { Meta } from '@/components/layout.tsx';
import { TextLink } from '@/components/text-link.tsx';
import styles from './about.module.css';

const EXPERIENCE = [
	{
		title: 'LLM Evaluation Engineer (Contract) @ DataAnnotation',
		period: '03/2024 - present',
		points: [
			'2,000+ hours evaluating frontier AI models and coding agents on real-world software engineering tasks.',
			'Author and run reproducible, Dockerized Harbor tasks, verifying agent output by hand for correctness, code quality, and edge cases.',
			'Review and compare AI-generated solutions across Python, TypeScript, Rust, PHP, C#, and Java, documenting subtle bugs and engineering trade-offs.',
		],
		href: 'https://www.dataannotation.tech/',
	},
	{
		title: "Undergraduate Research Assistant (NSERC USRA) @ Queen's University",
		period: '05/2025 - 08/2025',
		points: [
			"Solo-designed and built a Python MCP server connecting AI coding agents (Cline, Roo Code) to TELUS's corporate GitLab, as part of the MASE Lab's industry collaboration (selected from Prof. Juergen Dingel's formal methods course).",
			"Implemented GitLab OAuth SSO with background token refresh and signed JWTs for agent authentication, working inside TELUS's corporate network and internal certificate authority.",
			'Exposed 12+ GitLab resources (projects, merge requests, diffs, reviews, activity) along with background-computed repo metrics and CI diagnostics so large repositories never stalled the agent.',
		],
		href: 'https://labs.cs.queensu.ca/mase/',
	},
	{
		title: 'Full-stack Developer Intern @ Myadcenter',
		period: '08/2021 - 01/2022',
		points: [
			'Joined a six-person remote-only Scrum team and helped migrate a legacy PHP ad-scheduling and cross-posting platform (Facebook Marketplace, Kijiji) to Next.js, Express, and Redux.',
			'Built the core of the new admin panel and its React/Redux state layer; later recommended on LinkedIn by the CTO.',
		],
		href: 'https://www.crunchbase.com/organization/myadcenter',
	},
];

export default () => (
	<>
		<Meta
			title='about'
			description="I'm Ebrahim, a full-stack software engineer working across backends, UIs, Linux infrastructure, and embedded hardware."
		/>
		<h1>about/</h1>
		<div className={styles.about}>
			<section>
				<h2>Ebrahim Haghshenas</h2>
				<p>
					I'm a full-stack software engineer who likes owning systems end to end:
					backend, frontend, infrastructure, and lately firmware and custom PCBs
					too. I graduated from Queen's University in 2026 with a BComp (Honours) in
					Software Design.
				</p>
				<p>
					Since 2024, I've spent over 2,000 hours at DataAnnotation evaluating frontier
					AI models and coding agents on real software engineering work. I also use
					agentic coding tools every day on personal projects, and I've learned how to
					get the most out of them and where they still fail.
				</p>
				<p>
					Right now I'm building a{' '}
					<TextLink href='/posts/esp32-smartwatch'>standalone LTE smartwatch</TextLink>{' '}
					on a custom ESP32-based circuit board, and a{' '}
					<TextLink href='/posts/mailrr'>self-hosted mail app</TextLink>{' '}
					that brings multiple inboxes into one place and integrates ntfy for push notifications.
				</p>
				<div className={styles.links}>
					<TextLink external href='https://www.linkedin.com/in/ebrahim-hagh'>linkedin</TextLink>
					<TextLink external href='https://github.com/ebrahim37'>github</TextLink>
					<TextLink external href='https://news.ycombinator.com/user?id=ebrahimh'>hackernews</TextLink>
					<TextLink href='mailto:sayhi@ebra.dev'>email</TextLink>
				</div>
			</section>
			<section>
				<h2>Experience</h2>
				<CardList>
					{EXPERIENCE.map(position => (
						<Card external key={position.title} href={position.href}>
							<h3>{position.title}</h3>
							<p className={styles.period}>{position.period}</p>
							<ul className={styles.points}>
								{position.points.map(point => <li key={point}>{point}</li>)}
							</ul>
						</Card>
					))}
				</CardList>
			</section>
			<section>
				<h2>Skills</h2>
				<ul className={styles.skills}>
					<li><strong>Languages:</strong> TypeScript, JavaScript, Python, Rust, C++, Java, C#</li>
					<li><strong>Web:</strong> React, Next.js, Node.js, Express, Axum, SQLite, REST, OpenAPI</li>
					<li><strong>Infrastructure:</strong> Linux, Docker, Podman, systemd, Nix, Git, CI</li>
					<li><strong>AI:</strong> LLM coding agents, agent evaluation, MCP servers</li>
					<li><strong>Embedded:</strong> ESP-IDF, LVGL, Bluetooth LE, KiCad PCB design</li>
				</ul>
			</section>
			<section>
				<h2>This site</h2>
				<p>
					This site is built with{' '}
					<TextLink external href='https://vite.dev/' translate='no'>Vite</TextLink> and{' '}
					<TextLink external href='https://react.dev/' translate='no'>React</TextLink>,
					and hosted on Cloudflare Pages. For fast loads and minimal requests, each
					page is prerendered into a single HTML file with no framework JS and
					inlined CSS/fonts. You can read more about the setup{' '}
					<TextLink href='/posts/one-file-per-page'>here</TextLink>, or view the full
					source{' '}
					<TextLink external href='https://github.com/ebrahim37/blog'>on GitHub</TextLink>.
				</p>
			</section>
		</div>
	</>
);
