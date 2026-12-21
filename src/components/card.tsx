import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide';

import { Icon } from '@/components/icon.tsx';
import { type LinkProps, newTab } from '@/components/text-link.tsx';
import styles from './card.module.css';

export const CardList = ({ className, children }: { className?: string, children: ReactNode[] }) => (
	<ul className={className ? `${styles.list} ${className}` : styles.list}>
		{children.map((child, i) => <li key={i}>{child}</li>)}
	</ul>
);

// a bordered link, titled by the <h2> or <h3> among its children; omit href when nesting action links
export const Card = ({ external, hideIcon, href, children, ...props }: LinkProps & { hideIcon?: boolean, 'data-wip'?: boolean }) => {
	const inner = <><div className={styles.body}>{children}</div>{external && !hideIcon && <Icon icon={ExternalLink} />}</>;
	return href ? <a className={styles.card} href={href} {...external && newTab} {...props}>{inner}</a> : <div className={styles.card}>{inner}</div>;
};

export const CardLink = ({ external, ...props }: LinkProps) => <a className={styles.cardLink} {...external && newTab} {...props} />;
