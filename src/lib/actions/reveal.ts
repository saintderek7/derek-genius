type RevealOptions = {
	delay?: number;
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	node.style.setProperty('--reveal-delay', `${options.delay ?? 0}ms`);

	if (prefersReducedMotion) {
		node.classList.add('is-revealed');
		return;
	}

	node.classList.add('reveal');

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry?.isIntersecting) return;
			node.classList.add('is-revealed');
			observer.disconnect();
		},
		{
			threshold: 0.12,
			rootMargin: '0px 0px -7% 0px'
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
