import styles from './upcoming-toggle.module.css';

// runs in the browser (see +onRenderHtml.tsx). the css shows and hides the posts, by aria-expanded
export const client = (button: HTMLElement) => {
	button.onclick = () => {
		const show = button.getAttribute('aria-expanded') !== 'true';
		button.setAttribute('aria-expanded', String(show));
		button.textContent = `${show ? 'hide' : 'show'} upcoming posts`;
	};
};

// goes right after a <CardList> of posts, whose work-in-progress ones are hidden until it's clicked
export const UpcomingToggle = () => (
	<button className={styles.toggle} type='button' aria-expanded={false} data-client='upcoming-toggle'>
		show upcoming posts
	</button>
);
