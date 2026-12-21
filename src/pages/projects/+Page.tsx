import { ArrowUpRight } from 'lucide';

import { Card, CardLink, CardList } from '@/components/card.tsx';
import { Icon } from '@/components/icon.tsx';
import { Meta } from '@/components/layout.tsx';
import { newTab } from '@/components/text-link.tsx';
import styles from './projects.module.css';

type Project = {
	name: string,
	description: string,
	period: string,
	technologies: string[],
	href?: string,
	demo?: string,
	closedSource?: boolean,
};

// an href is the project's repo, site or post on this blog; without one, its card isn't a link
const PROJECTS: Project[] = [
	{
		name: 'esp32-smartwatch',
		description: 'Standalone LTE and GPS smartwatch built on a custom 4-layer JLCPCB board using only LCSC parts, powered by an ESP32 classic and a Quectel EG916Q modem. Runs ESP-IDF/LVGL firmware and includes an OpenStreetMap-based maps app backed by a self-hosted Rust server.',
		period: '2026',
		technologies: ['ESP-IDF', 'KiCad', 'LVGL', 'Rust'],
		href: '/posts/esp32-smartwatch',
	},
	{
		name: 'mailrr',
		description: 'Self-hosted mail client replacing a five-container Roundcube stack with a single Rust binary and SQLite. Syncs Gmail and iCloud over IMAP into a unified inbox with multi-identity SMTP, FTS5 search, SSE updates, and ntfy notifications that can mark mail as read.',
		period: '2026',
		technologies: ['Rust', 'Axum', 'SQLite', 'React'],
		href: 'https://github.com/ebrahim37/mailrr',
	},
	{
		name: 'infra',
		description: 'Declarative Fedora CoreOS infrastructure for my homelab and VPS using Podman Quadlets, systemd services, and SOPS-encrypted secrets, designed so any host rebuilds cleanly from config and backed-up volumes.',
		period: '2026',
		technologies: ['Fedora CoreOS', 'Butane', 'Podman', 'systemd'],
		href: 'https://github.com/ebrahim37/infra',
	},
	{
		name: 'nixos-configs',
		description: 'Declarative NixOS dev VM configs for Windows and macOS with LUKS disk encryption, a shared Firefox profile, persistent tmux sessions, Tailscale networking, and remote GUI forwarding over Waypipe.',
		period: '2026',
		technologies: ['NixOS', 'Nix flakes', 'QEMU', 'Waypipe'],
		href: 'https://github.com/ebrahim37/nixos-configs',
	},
	{
		name: 'revved-up',
		description: "Full-stack capstone app built with four classmates for Queen's Revved Up physiotherapy gym. Manages templated exercise plans with Google OAuth and role-based access control for patients, students, trainers, and admins.",
		period: '2026',
		technologies: ['TypeScript', 'React', 'Elysia', 'Drizzle'],
		href: 'https://revved-up.skhs.queensu.ca/',
		closedSource: true,
	},
	{
		name: 'wealthgate',
		description: 'Real-time fractional real-estate investing prototype with Plaid bank-account linking and live order updates over Socket.IO.',
		period: '2023',
		technologies: ['Next.js', 'Express', 'Plaid', 'Socket.IO'],
		href: 'https://wealthgate.ebra.dev/',
		closedSource: true,
	},
	{
		name: 'orionlotto',
		description: 'Full-stack casino platform with real-time games over Socket.IO and USDC deposits and withdrawals on the Stellar network.',
		period: '2022',
		technologies: ['SolidJS', 'Express', 'Socket.IO', 'Stellar'],
		href: 'https://github.com/ebrahim37/orionlotto',
		demo: 'https://orion.ebra.dev/',
	},
	{
		name: 'maze-solver',
		description: 'Interactive pathfinding visualizer in C++ and Dear ImGui, compiled to WebAssembly to run A*, Dijkstra, BFS, and DFS on maze images in the browser.',
		period: '2021',
		technologies: ['C++', 'WebAssembly', 'Dear ImGui', 'GLFW'],
		href: 'https://github.com/ebrahim37/maze-solver',
		demo: 'https://ebra.dev/maze-solver/',
	},
	{
		name: 'lumite',
		description: 'Client-side Stellar wallet for creating and managing XLM accounts entirely in the browser, with no backend.',
		period: '2022',
		technologies: ['Next.js', 'Preact', 'Stellar'],
		href: 'https://github.com/ebrahim37/lumite',
		demo: 'https://ebra.dev/lumite/',
	},
	{
		name: 'xplorit',
		description: 'Real-time geocaching-inspired exploration game built at TurnerHacks 2021, where it won 2nd place.',
		period: '2021',
		technologies: ['JavaScript', 'Express', 'Socket.IO'],
		href: 'https://github.com/ebrahim37/xplorit',
	},
	{
		name: 'manhunt',
		description: 'Real-time multiplayer browser game using the Geolocation API to stream live player positions across a city-scale game board.',
		period: '2021',
		technologies: ['JavaScript', 'Express', 'Socket.IO'],
		href: 'https://github.com/ebrahim37/manhunt',
	},
	{
		name: 'spigot-compass',
		description: "Minecraft Bukkit plugin implementing live player-tracking compasses inspired by Dream's Manhunt series.",
		period: '2020',
		technologies: ['Java', 'Bukkit'],
		href: 'https://github.com/ebrahim37/spigot-compass',
	},
	{
		name: 'steganography',
		description: 'C++ CLI tool for hiding and extracting plaintext messages inside PNG images.',
		period: '2020',
		technologies: ['C++', 'stb_image'],
		href: 'https://github.com/ebrahim37/steganography',
	},
	{
		name: 'kernel-read-write-using-ioctl',
		description: 'Windows kernel-mode driver exposing cross-process memory read/write operations to user-space clients over IOCTL.',
		period: '2020',
		technologies: ['C++', 'Windows', 'Kernel development'],
		href: 'https://github.com/ebrahim37/kernel-read-write-using-ioctl',
	},
];

export default () => (
	<>
		<Meta
			title='projects'
			description='My favorite projects over the years.'
		/>
		<h1>projects/</h1>
		<CardList className={styles.grid}>
			{PROJECTS.map(project => {
				const external = project.href?.startsWith('http');
				return (
					<Card key={project.name} external={external} hideIcon={project.closedSource} href={project.demo ? undefined : project.href}>
						<h2>
							{project.demo ? <CardLink external={external} href={project.href}>{project.name}</CardLink> : project.name}
							<span className={styles.year}>{project.period}</span>
							{project.closedSource && <span className={styles.closedSource}>(closed source)</span>}
						</h2>
						<p className={styles.description}>{project.description}</p>
						<div className={styles.footer}>
							<div className={styles.technologies} translate='no'>
								{project.technologies.map(technology => <span key={technology}>{technology}</span>)}
							</div>
							{project.demo && (
								<a className={styles.demo} data-card-action href={project.demo} {...newTab}>
									See live
									<Icon icon={ArrowUpRight} />
									<span className='sr-only'> demo of {project.name}, opens in a new tab</span>
								</a>
							)}
						</div>
					</Card>
				);
			})}
		</CardList>
	</>
);
