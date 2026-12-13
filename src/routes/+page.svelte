<script lang="ts">
	import { browser } from '$app/env';
	import { onMount, tick } from 'svelte';
	import GeniusField from '#lib/components/GeniusField.svelte';
	import Seal from '#lib/components/Seal.svelte';
	import { reveal } from '#lib/actions/reveal.js';

	const email = 'hello@dereklochinski.com';

	const navItems = [
		{ label: 'Genius', href: '#genius' },
		{ label: 'Work', href: '#work' },
		{ label: 'Toolkit', href: '#toolkit' },
		{ label: 'Contact', href: '#contact' }
	];

	const principles = [
		{
			number: '01',
			title: 'Taste is a technology.',
			copy: 'A point of view beats a trend cycle. The details are not decoration — they are the strategy made visible.'
		},
		{
			number: '02',
			title: 'Weird is a feature.',
			copy: 'The memorable thing is rarely the safe thing. Make the idea earn its silhouette, then give it somewhere to live.'
		},
		{
			number: '03',
			title: 'Ship the feeling.',
			copy: 'A beautiful deck is not the destination. The work has to move, hold up in the wild, and make someone feel something.'
		}
	];

	const capabilities = [
		{
			number: '01',
			title: 'Brand worlds',
			copy: 'Strategy, naming, positioning, identity systems, art direction, and launch worlds. A brand is not a logo. It is a point of view with a nervous system.',
			tags: ['Strategy', 'Identity', 'Voice', 'Art direction']
		},
		{
			number: '02',
			title: 'Digital experiences',
			copy: 'Creative development, interactive sites, motion systems, WebGL and PixiJS environments. Design and engineering in the same brain, which saves a lot of explaining.',
			tags: ['SvelteKit', 'Motion', 'WebGL', 'Design engineering']
		},
		{
			number: '03',
			title: 'Product thinking',
			copy: 'UX architecture, interface systems, rapid prototypes, and workshop energy that actually ends with decisions instead of another round of alignment.',
			tags: ['UX', 'Prototyping', 'Systems', 'Facilitation']
		},
		{
			number: '04',
			title: 'Weird R&D',
			copy: 'Generative identities, browser toys, installation ideas, and other things that begin with “what if…” and end with “oh, that is actually useful.”',
			tags: ['PixiJS', 'Generative', 'Experiments', 'Fun']
		}
	];

	const ideas = [
		{
			label: 'A digital experience',
			text: 'A living archive for unfinished thoughts — part library, part playground, all atmosphere.'
		},
		{
			label: 'A brand world',
			text: 'An identity that changes with the weather but never loses the plot.'
		},
		{
			label: 'A product',
			text: 'A calendar that only shows the days you will actually remember.'
		},
		{
			label: 'A small revolution',
			text: 'A record label for sounds that have not been invented yet.'
		},
		{
			label: 'A digital experience',
			text: 'A museum of almost-right ideas, beautifully lit and open late.'
		},
		{
			label: 'A brand world',
			text: 'A typeface that gets louder when you tell the truth.'
		},
		{
			label: 'A product',
			text: 'A digital campfire for people building things after midnight.'
		},
		{
			label: 'A small revolution',
			text: 'A store that sells nothing but makes you want everything.'
		},
		{
			label: 'A digital experience',
			text: 'An onboarding experience that feels like the first minute of a great film.'
		},
		{
			label: 'A brand world',
			text: 'A tiny website that makes a very large feeling.'
		},
		{
			label: 'A product',
			text: 'A public transport map for creative chaos.'
		},
		{
			label: 'A small revolution',
			text: 'A field guide to being early, not wrong.'
		}
	];

	const waveBars = [
		18, 38, 70, 44, 88, 56, 28, 74, 96, 48, 64, 32, 82, 52, 24, 68, 90, 40, 58, 76, 30, 86, 50,
		62, 36, 72, 92, 46, 66, 26
	];

	const petals = [0, 45, 90, 135, 180, 225, 270, 315];

	let scrolled = $state(false);
	let progress = $state(0);
	let menuOpen = $state(false);
	let menuButton = $state<HTMLButtonElement>();
	let menuCloseButton = $state<HTMLButtonElement>();
	let menuPanel = $state<HTMLDivElement>();
	let ideaIndex = $state(0);
	let ideaCount = $state(1);
	let utcTime = $state('--:--:--');

	let currentIdea = $derived(ideas[ideaIndex] ?? ideas[0]);

	async function openMenu() {
		menuOpen = true;
		await tick();
		menuCloseButton?.focus();
	}

	function closeMenu(restoreFocus = true) {
		if (!menuOpen) return;
		menuOpen = false;
		if (restoreFocus) menuButton?.focus();
	}

	function nextIdea() {
		let nextIndex = ideaIndex;

		while (ideas.length > 1 && nextIndex === ideaIndex) {
			nextIndex = Math.floor(Math.random() * ideas.length);
		}

		ideaIndex = nextIndex;
		ideaCount += 1;
	}

	onMount(() => {
		let frame = 0;

		const updateScroll = () => {
			const scrollable = document.documentElement.scrollHeight - window.innerHeight;
			progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
			scrolled = window.scrollY > 24;
		};

		const scheduleScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(updateScroll);
		};

		const updateClock = () => {
			utcTime = new Intl.DateTimeFormat('en-GB', {
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit',
				hour12: false,
				timeZone: 'UTC'
			}).format(new Date());
		};

		const handleKeydown = (event: KeyboardEvent) => {
			if (!menuOpen) return;

			if (event.key === 'Escape') {
				closeMenu();
				return;
			}

			if (event.key !== 'Tab' || !menuPanel) return;

			const focusable = [...menuPanel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
			const first = focusable[0];
			const last = focusable[focusable.length - 1];

			if (!first || !last) return;

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		updateScroll();
		updateClock();

		const clock = window.setInterval(updateClock, 1000);

		window.addEventListener('scroll', scheduleScroll, { passive: true });
		window.addEventListener('resize', scheduleScroll);
		window.addEventListener('keydown', handleKeydown);

		return () => {
			cancelAnimationFrame(frame);
			window.clearInterval(clock);
			window.removeEventListener('scroll', scheduleScroll);
			window.removeEventListener('resize', scheduleScroll);
			window.removeEventListener('keydown', handleKeydown);
		};
	});

	$effect(() => {
		if (!browser) return;

		document.body.classList.toggle('menu-open', menuOpen);

		return () => {
			document.body.classList.remove('menu-open');
		};
	});
</script>

<svelte:head>
	<title>Derek Lochinski — Genius</title>
	<meta
		name="description"
		content="Derek Lochinski is a designer, creative developer, and professional idea mechanic making brands and digital experiences with a pulse."
	/>
	<meta property="og:title" content="Derek Lochinski — Genius" />
	<meta
		property="og:description"
		content="Brands, interfaces, and digital rabbit holes for people who refuse to be boring."
	/>
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="Derek Lochinski — Genius" />
	<meta
		name="twitter:description"
		content="Brands, interfaces, and digital rabbit holes for people who refuse to be boring."
	/>
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<GeniusField />

<div
	class="scroll-progress"
	style:transform={`scaleX(${progress})`}
	aria-hidden="true"
></div>

<header class="site-header" class:is-scrolled={scrolled}>
	<a class="brand" href="#top" aria-label="Derek Lochinski, back to top">
		<span class="brand-mark" aria-hidden="true">DL</span>
		<span class="brand-name">Derek<br />Lochinski</span>
	</a>

	<nav class="desktop-nav" aria-label="Primary navigation">
		{#each navItems as item, index}
			<a href={item.href}>
				<span>{item.label}</span>
				<sup>0{index + 1}</sup>
			</a>
		{/each}
	</nav>

	<div class="header-actions">
		<a class="header-cta" href={`mailto:${email}`}>
			<span>Start a project</span>
			<span aria-hidden="true">↗</span>
		</a>

		<button
			class="menu-button"
			type="button"
			bind:this={menuButton}
			aria-expanded={menuOpen}
			aria-controls="site-menu"
			onclick={openMenu}
		>
			<span class="menu-button-label">Menu</span>
			<span class="menu-icon" aria-hidden="true"><i></i><i></i></span>
		</button>
	</div>
</header>

{#if menuOpen}
	<div
		id="site-menu"
		class="menu-overlay"
		role="dialog"
		aria-modal="true"
		aria-label="Site menu"
		bind:this={menuPanel}
	>
		<div class="menu-top">
			<span class="mono">Navigation / 00—04</span>
			<button class="menu-close" type="button" bind:this={menuCloseButton} onclick={() => closeMenu()}>
				Close <span aria-hidden="true">✕</span>
			</button>
		</div>

		<nav class="menu-nav" aria-label="Mobile navigation">
			{#each navItems as item, index}
				<a href={item.href} onclick={() => closeMenu(false)}>
					<span class="menu-index">0{index + 1}</span>
					<span>{item.label}</span>
					<span class="menu-arrow" aria-hidden="true">↘</span>
				</a>
			{/each}
		</nav>

		<div class="menu-footer">
			<p class="mono">Independent creative practice<br />Working everywhere / 2026</p>
			<a class="menu-email" href={`mailto:${email}`} onclick={() => closeMenu(false)}>{email}</a>
		</div>
	</div>
{/if}

<main id="main">
	<section id="top" class="hero" aria-labelledby="hero-title">
		<div class="hero-glow" aria-hidden="true"></div>

		<div class="hero-top container">
			<p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> Independent creative practice</p>
			<p class="hero-status eyebrow"><span aria-hidden="true">✳</span> Genius field: live</p>
		</div>

		<div class="hero-stage container">
			<p class="hero-side-note mono" aria-hidden="true">Move to think / think to move / repeat</p>

			<div class="hero-seal"><Seal /></div>

			<h1 id="hero-title" class="hero-title">
				<span class="hero-line hero-line-a">Derek</span>
				<span class="hero-line hero-line-b">Lochinski</span>
				<span class="hero-line hero-line-c">
					<em>is a</em>
					<span>Genius<sup>®</sup></span>
				</span>
			</h1>

			<p class="hero-sticker" aria-hidden="true">
				<span class="hero-sticker-star">✳</span>
				<span>No bad ideas.<br />Just early drafts.</span>
			</p>
		</div>

		<div class="hero-bottom container">
			<div class="hero-index">
				<p class="mono">No. 001 / Personal site</p>
				<div class="scroll-cue" aria-hidden="true">
					<span class="scroll-line"></span>
					<span class="mono">Scroll to think</span>
				</div>
			</div>

			<p class="hero-lede">
				I turn sharp strategy, strange ideas, and front-end craft into brands and digital worlds
				people feel before they understand.
			</p>

			<div class="hero-actions">
				<a class="button button--solid" href="#work">
					<span>See the proof</span>
					<span aria-hidden="true">↓</span>
				</a>
				<a class="button button--ghost" href={`mailto:${email}`}>
					<span>Start something</span>
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>
	</section>

	<div class="ticker" aria-hidden="true">
		<div class="ticker-track">
			{#each [0, 1] as copy}
				<div class="ticker-group" aria-hidden={copy === 1 ? 'true' : undefined}>
					<span>Identity</span><span class="ticker-star">✳</span>
					<span>Digital experiences</span><span class="ticker-star">✳</span>
					<span>Creative code</span><span class="ticker-star">✳</span>
					<span>Art direction</span><span class="ticker-star">✳</span>
					<span>Good trouble</span><span class="ticker-star">✳</span>
				</div>
			{/each}
		</div>
	</div>

	<section id="genius" class="section thesis" aria-labelledby="thesis-title">
		<div class="section-rail section-rail--light container">
			<span>01 / The thesis</span>
			<span>An unapologetically personal practice</span>
		</div>

		<div class="thesis-grid container">
			<div class="thesis-heading-wrap" use:reveal>
				<p class="eyebrow thesis-kicker">On the subject of genius</p>
				<h2 id="thesis-title" class="display thesis-title">
					Genius is<br /><em>just</em> taste<br /><span>+ nerve.</span>
				</h2>
				<p class="thesis-note">
					<span aria-hidden="true">↳</span> The “genius” part is mostly curiosity with better lighting.
				</p>
			</div>

			<div class="thesis-body">
				<p class="thesis-lead" use:reveal={{ delay: 90 }}>
					Derek Lochinski is a designer, creative developer, and professional idea mechanic.
				</p>
				<p use:reveal={{ delay: 160 }}>
					The work lives where strategy gets sharp, type gets loud, and the browser gets interesting.
					No decoration for decoration’s sake. Just the right amount of strange — built to be useful,
					remembered, and slightly hard to explain to the person next to you.
				</p>

				<div class="principles">
					{#each principles as principle, index}
						<article class="principle" use:reveal={{ delay: 80 + index * 80 }}>
							<span class="principle-number mono">{principle.number}</span>
							<h3>{principle.title}</h3>
							<p>{principle.copy}</p>
						</article>
					{/each}
				</div>
			</div>
		</div>

		<div class="stats container" use:reveal={{ delay: 120 }}>
			<div class="stat">
				<span class="stat-value">∞</span>
				<span class="stat-label mono">Ideas on tap</span>
			</div>
			<div class="stat">
				<span class="stat-value">0</span>
				<span class="stat-label mono">Templates used</span>
			</div>
			<div class="stat">
				<span class="stat-value">01</span>
				<span class="stat-label mono">Obsessed human</span>
			</div>
			<div class="stat">
				<span class="stat-value">100%</span>
				<span class="stat-label mono">Made with intent</span>
			</div>
		</div>
	</section>

	<section id="work" class="section work" aria-labelledby="work-title">
		<div class="section-rail container">
			<span>02 / Selected studies</span>
			<span>Concepts, curiosities &amp; controlled chaos</span>
		</div>

		<div class="work-heading container">
			<h2 id="work-title" class="display" use:reveal>Good trouble,<br /><em>selected.</em></h2>
			<p use:reveal={{ delay: 100 }}>
				Self-initiated studies in identity, interface, and atmosphere. Built to show how I think,
				not just how I decorate.
			</p>
		</div>

		<div class="work-grid container">
			<article class="project project-nocturne" use:reveal>
				<div class="project-art art-nocturne">
					<span class="art-code mono">Concept / 001</span>
					<span class="art-clock mono">03:17 AM / somewhere</span>
					<div class="nocturne-glow" aria-hidden="true"></div>
					<div class="nocturne-orb" aria-hidden="true"></div>
					<div class="nocturne-orbit nocturne-orbit-a" aria-hidden="true"></div>
					<div class="nocturne-orbit nocturne-orbit-b" aria-hidden="true"></div>
					<div class="nocturne-wave" aria-hidden="true">
						{#each waveBars as height, index}
							<span style={`--h: ${height}%; --d: ${index * 0.045}s`}></span>
						{/each}
					</div>
					<span class="nocturne-type" aria-hidden="true">Nocturne</span>
				</div>
				<div class="project-meta">
					<div>
						<h3>Nocturne</h3>
						<p class="mono">Identity / Web / Sound</p>
					</div>
					<span class="project-year mono">2026</span>
				</div>
			</article>

			<article class="project project-halftone" use:reveal={{ delay: 100 }}>
				<div class="project-art art-halftone">
					<span class="art-code mono">Concept / 002</span>
					<div class="halftone-disc" aria-hidden="true"></div>
					<div class="halftone-type" aria-hidden="true">
						<span>Half</span><span>/Tone</span>
					</div>
					<div class="halftone-dots" aria-hidden="true"></div>
					<span class="halftone-caption mono" aria-hidden="true">A poster machine with opinions</span>
				</div>
				<div class="project-meta">
					<div>
						<h3>Halftone</h3>
						<p class="mono">Product / Dev / Type</p>
					</div>
					<span class="project-year mono">2025</span>
				</div>
			</article>

			<article class="project project-superbloom" use:reveal={{ delay: 120 }}>
				<div class="project-art art-superbloom">
					<span class="art-code mono">Concept / 003</span>
					<span class="art-clock mono">Spring / forever</span>
					<div class="superbloom-sun" aria-hidden="true"></div>
					<svg class="flower flower-a" viewBox="0 0 200 200" aria-hidden="true">
						<g fill="var(--paper)">
							{#each petals as angle}
								<ellipse cx="100" cy="54" rx="24" ry="43" transform={`rotate(${angle} 100 100)`} />
							{/each}
						</g>
						<circle cx="100" cy="100" r="22" fill="var(--orange)" />
					</svg>
					<svg class="flower flower-b" viewBox="0 0 200 200" aria-hidden="true">
						<g fill="var(--acid)">
							{#each petals as angle}
								<ellipse cx="100" cy="54" rx="24" ry="43" transform={`rotate(${angle} 100 100)`} />
							{/each}
						</g>
						<circle cx="100" cy="100" r="22" fill="var(--ink)" />
					</svg>
					<div class="superbloom-copy" aria-hidden="true">
						<span>Super</span><span>bloom</span>
					</div>
					<p class="superbloom-caption mono" aria-hidden="true">A campaign that grows in the browser</p>
				</div>
				<div class="project-meta">
					<div>
						<h3>Superbloom</h3>
						<p class="mono">Campaign / Motion / Generative</p>
					</div>
					<span class="project-year mono">2026</span>
				</div>
			</article>
		</div>

		<p class="work-footnote container">
			These are concept studies, not client claims. Ask about the thinking behind any of them —
			that is where the good part lives.
		</p>
	</section>

	<section id="toolkit" class="section toolkit" aria-labelledby="toolkit-title">
		<div class="section-rail section-rail--light container">
			<span>03 / The toolkit</span>
			<span>Strategy brain / design hands / front-end appetite</span>
		</div>

		<div class="toolkit-heading container">
			<h2 id="toolkit-title" class="display" use:reveal>A well-<br /><em>stocked</em> brain.</h2>
			<p use:reveal={{ delay: 100 }}>
				The short version: big-picture thinking and hands-on making, under one roof. The longer
				version is below. Click around.
			</p>
		</div>

		<div class="capabilities container">
			{#each capabilities as capability, index}
				<details class="capability" open={index === 0}>
					<summary>
						<span class="capability-number mono">{capability.number}</span>
						<span class="capability-title">{capability.title}</span>
						<span class="capability-plus" aria-hidden="true"><i></i><i></i></span>
					</summary>
					<div class="capability-body">
						<p>{capability.copy}</p>
						<ul class="tags" aria-label={`${capability.title} services`}>
							{#each capability.tags as tag}
								<li>{tag}</li>
							{/each}
						</ul>
					</div>
				</details>
			{/each}
		</div>
	</section>

	<section id="engine" class="section engine" aria-labelledby="engine-title">
		<div class="section-rail section-rail--light container">
			<span>04 / The genius engine</span>
			<span>Patent pending / probably</span>
		</div>

		<div class="engine-grid container">
			<div class="engine-heading" use:reveal>
				<p class="eyebrow">A very serious creative instrument</p>
				<h2 id="engine-title" class="display">Press the button.<br />Become <em>briefly</em> brilliant.</h2>
				<p class="engine-note">
					One click. One idea. Zero meetings. The machine is powered by instinct, caffeine, and an
					unreasonable belief that the next thought might be the good one.
				</p>
			</div>

			<div class="machine" use:reveal={{ delay: 120 }}>
				<div class="machine-top">
					<span class="mono">Idea unit / online</span>
					<span class="mono">No. {String(ideaCount).padStart(4, '0')}</span>
				</div>

				<div class="machine-output" aria-live="polite">
					<span class="idea-label mono">{currentIdea.label}</span>
					{#key ideaCount}
						<p class="idea-text">{currentIdea.text}</p>
					{/key}
				</div>

				<button class="idea-button" type="button" onclick={nextIdea}>
					<span>Generate another</span>
					<span class="idea-button-icon" aria-hidden="true">✳</span>
				</button>

				<p class="machine-fineprint mono">Results not guaranteed. Genius not included. Curiosity required.</p>
			</div>
		</div>
	</section>

	<section id="contact" class="section contact" aria-labelledby="contact-title">
		<div class="section-rail container">
			<span>05 / The part where we talk</span>
			<span>Open for select projects / 2027</span>
		</div>

		<div class="contact-grid container">
			<div class="contact-heading" use:reveal>
				<p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> Currently taking good trouble</p>
				<h2 id="contact-title" class="display contact-title">
					Let’s make<br />something<br /><em>undeniable.</em>
				</h2>
			</div>

			<div class="contact-body" use:reveal={{ delay: 100 }}>
				<p class="contact-lead">
					Bring a brief, a half-thought, or a napkin. I’ll bring the rest.
				</p>
				<p>
					The best projects start before they are fully explainable. If you have a feeling, a
					problem, or a beautifully unreasonable idea, send it over.
				</p>

				<a class="email-link" href={`mailto:${email}`}>
					<span>{email}</span>
					<span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>

		<div class="contact-meta container">
			<div>
				<span class="mono">Availability</span>
				<p>Select projects / 2027</p>
			</div>
			<div>
				<span class="mono">Based</span>
				<p>Everywhere the wifi is good</p>
			</div>
			<div>
				<span class="mono">Best brief</span>
				<p>Honest, ambitious, a little strange</p>
			</div>
			<div>
				<span class="mono">Response time</span>
				<p>Faster than a committee</p>
			</div>
		</div>
	</section>
</main>

<footer class="site-footer">
	<div class="footer-top container">
		<a class="footer-brand" href="#top" aria-label="Back to top">
			<span>Derek Lochinski</span>
			<span aria-hidden="true">✳</span>
		</a>

		<a class="back-to-top" href="#top">
			Back to top <span aria-hidden="true">↑</span>
		</a>
	</div>

	<div class="footer-bottom container">
		<span class="mono">© 2026 Derek Lochinski / All ideas reserved</span>
		<span class="mono">Built with SvelteKit + PixiJS + Bun</span>
		<span class="mono footer-clock">UTC {utcTime}</span>
	</div>
</footer>

<style>
	/* ---------- Header ---------- */
	.scroll-progress {
		position: fixed;
		z-index: 220;
		top: 0;
		left: 0;
		width: 100%;
		height: 3px;
		transform-origin: left center;
		background: var(--acid);
	}

	.site-header {
		position: fixed;
		z-index: 120;
		top: 0;
		left: 0;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		width: 100%;
		padding: 1.15rem var(--gutter);
		border-bottom: 1px solid transparent;
		transition:
			background-color 320ms ease,
			border-color 320ms ease,
			padding 320ms ease,
			backdrop-filter 320ms ease;
	}

	.site-header.is-scrolled {
		padding-block: 0.72rem;
		border-color: var(--line);
		background: rgba(10, 10, 11, 0.72);
		backdrop-filter: blur(20px);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		gap: 0.72rem;
	}

	.brand-mark {
		display: grid;
		width: 2.45rem;
		aspect-ratio: 1;
		place-items: center;
		background: var(--acid);
		color: var(--ink);
		font-family: var(--mono);
		font-size: 0.64rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		transition:
			transform 300ms var(--ease),
			background-color 300ms ease;
	}

	.brand:hover .brand-mark {
		transform: rotate(-8deg) scale(1.05);
		background: var(--paper);
	}

	.brand-name {
		font-size: 0.75rem;
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: 0.01em;
		text-transform: uppercase;
	}

	.desktop-nav {
		display: flex;
		align-items: center;
		justify-self: center;
		gap: clamp(1.1rem, 2vw, 2rem);
	}

	.desktop-nav a {
		position: relative;
		display: inline-flex;
		align-items: flex-start;
		gap: 0.28rem;
		padding-block: 0.35rem;
		font-family: var(--mono);
		font-size: 0.67rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.desktop-nav a::after {
		position: absolute;
		bottom: 0.1rem;
		left: 0;
		width: 100%;
		height: 1px;
		background: var(--acid);
		content: '';
		transform: scaleX(0);
		transform-origin: right center;
		transition: transform 300ms var(--ease);
	}

	.desktop-nav a:hover::after {
		transform: scaleX(1);
		transform-origin: left center;
	}

	.desktop-nav sup {
		font-size: 0.48rem;
		line-height: 1;
		color: var(--acid);
	}

	.header-actions {
		display: flex;
		align-items: center;
		justify-self: end;
		gap: 0.75rem;
	}

	.header-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.62rem 0.86rem;
		border: 1px solid var(--line-strong);
		font-family: var(--mono);
		font-size: 0.64rem;
		font-weight: 500;
		letter-spacing: 0.07em;
		text-transform: uppercase;
		transition:
			background-color 220ms ease,
			color 220ms ease,
			border-color 220ms ease;
	}

	.header-cta:hover {
		border-color: var(--acid);
		background: var(--acid);
		color: var(--ink);
	}

	.menu-button {
		display: none;
		align-items: center;
		gap: 0.55rem;
		padding: 0.62rem 0;
		background: transparent;
		cursor: pointer;
		font-family: var(--mono);
		font-size: 0.65rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.menu-icon {
		display: grid;
		gap: 4px;
		width: 1.2rem;
	}

	.menu-icon i {
		display: block;
		width: 100%;
		height: 1px;
		background: currentColor;
	}

	/* ---------- Mobile menu ---------- */
	.menu-overlay {
		position: fixed;
		z-index: 150;
		inset: 0;
		display: flex;
		flex-direction: column;
		padding: 1.2rem var(--gutter) 2rem;
		background:
			radial-gradient(circle at 90% 10%, rgba(255, 91, 53, 0.14), transparent 25rem),
			radial-gradient(circle at 8% 90%, rgba(217, 255, 63, 0.1), transparent 22rem),
			var(--ink);
		animation: menu-in 420ms var(--ease) both;
	}

	@keyframes menu-in {
		from {
			opacity: 0;
			clip-path: inset(0 0 100% 0);
		}
		to {
			opacity: 1;
			clip-path: inset(0);
		}
	}

	.menu-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--line);
	}

	.menu-close {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		background: transparent;
		cursor: pointer;
		font-family: var(--mono);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.menu-nav {
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: center;
		padding-block: 2rem;
	}

	.menu-nav a {
		display: grid;
		grid-template-columns: 2.1rem 1fr auto;
		align-items: baseline;
		gap: 0.8rem;
		padding-block: 0.48rem;
		border-bottom: 1px solid var(--line);
		font-size: clamp(2.9rem, 13vw, 6rem);
		font-weight: 800;
		font-stretch: 88%;
		line-height: 0.95;
		letter-spacing: -0.06em;
		text-transform: uppercase;
	}

	.menu-index {
		font-family: var(--mono);
		font-size: 0.68rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--acid);
	}

	.menu-arrow {
		font-size: 1.4rem;
		font-weight: 400;
		transition: transform 260ms var(--ease);
	}

	.menu-nav a:hover .menu-arrow {
		transform: translate(0.2rem, 0.2rem);
	}

	.menu-footer {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 2rem;
		padding-top: 1.3rem;
		border-top: 1px solid var(--line);
	}

	.menu-email {
		font-size: clamp(0.9rem, 2.4vw, 1.3rem);
		font-weight: 600;
		letter-spacing: -0.02em;
	}

	/* ---------- Hero ---------- */
	.hero {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		min-height: 100svh;
		padding-top: clamp(7rem, 12vh, 9rem);
		padding-bottom: 1.4rem;
		overflow: clip;
	}

	.hero-glow {
		position: absolute;
		z-index: -1;
		top: 6%;
		right: -12%;
		width: min(62vw, 58rem);
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(255, 91, 53, 0.2), rgba(255, 91, 53, 0) 66%);
		filter: blur(20px);
		pointer-events: none;
	}

	.hero-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-bottom: 0.8rem;
		border-bottom: 1px solid var(--line);
	}

	.hero-top p {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
	}

	.status-dot {
		display: inline-block;
		width: 0.46rem;
		height: 0.46rem;
		border-radius: 50%;
		background: var(--acid);
		box-shadow: 0 0 0 0 rgba(217, 255, 63, 0.55);
		animation: status-pulse 2.6s ease-out infinite;
	}

	@keyframes status-pulse {
		55% {
			box-shadow: 0 0 0 0.42rem rgba(217, 255, 63, 0);
		}
		100% {
			box-shadow: 0 0 0 0 rgba(217, 255, 63, 0);
		}
	}

	.hero-status {
		color: var(--acid);
	}

	.hero-stage {
		position: relative;
		display: flex;
		flex: 1;
		align-items: center;
		padding-block: clamp(2.3rem, 5vh, 4.5rem);
	}

	.hero-side-note {
		position: absolute;
		top: 50%;
		left: calc(var(--gutter) - 1.6rem);
		color: rgba(242, 237, 225, 0.4);
		transform: translateY(-50%) rotate(180deg);
		writing-mode: vertical-rl;
	}

	.hero-seal {
		position: absolute;
		z-index: 3;
		top: 1.5rem;
		right: var(--gutter);
		width: clamp(7.75rem, 12vw, 11.5rem);
	}

	.hero-title {
		position: relative;
		z-index: 2;
		width: 100%;
		font-size: clamp(4.1rem, 14.5vw, 15rem);
		font-weight: 800;
		font-stretch: 87%;
		line-height: 0.72;
		letter-spacing: -0.075em;
		text-transform: uppercase;
	}

	.hero-line {
		display: block;
		animation: hero-rise 1100ms var(--ease) both;
	}

	.hero-line-a {
		padding-left: 0.02em;
	}

	.hero-line-b {
		margin-top: 0.03em;
		text-align: right;
		color: transparent;
		-webkit-text-stroke: clamp(1px, 0.11vw, 2px) var(--paper);
		animation-delay: 90ms;
	}

	.hero-line-c {
		display: flex;
		align-items: baseline;
		justify-content: flex-end;
		gap: 0.18em;
		margin-top: 0.08em;
		font-size: 0.72em;
		line-height: 0.86;
		animation-delay: 180ms;
	}

	.hero-line-c em {
		font-family: var(--serif);
		font-size: 0.58em;
		font-weight: 400;
		font-style: italic;
		line-height: 1;
		letter-spacing: -0.02em;
		color: var(--orange);
		text-transform: none;
	}

	.hero-line-c > span {
		color: var(--acid);
	}

	.hero-line-c sup {
		margin-left: 0.06em;
		font-family: var(--mono);
		font-size: 0.13em;
		font-weight: 500;
		letter-spacing: 0;
		vertical-align: top;
		color: var(--paper);
	}

	@keyframes hero-rise {
		from {
			opacity: 0;
			transform: translateY(42%) rotate(1.5deg);
		}
		to {
			opacity: 1;
			transform: translateY(0) rotate(0);
		}
	}

	.hero-sticker {
		position: absolute;
		z-index: 3;
		bottom: 7%;
		left: var(--gutter);
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.62rem 0.8rem;
		border: 1px solid var(--line-strong);
		background: rgba(10, 10, 11, 0.5);
		backdrop-filter: blur(12px);
		font-family: var(--mono);
		font-size: 0.58rem;
		line-height: 1.35;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		transform: rotate(-3deg);
	}

	.hero-sticker-star {
		font-size: 1.35rem;
		line-height: 1;
		color: var(--acid);
	}

	.hero-bottom {
		display: grid;
		grid-template-columns: 0.85fr 1.5fr auto;
		gap: clamp(1.5rem, 4vw, 4rem);
		align-items: start;
		padding-top: 1rem;
		border-top: 1px solid var(--line);
	}

	.hero-index {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.scroll-cue {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		color: var(--paper-dim);
	}

	.scroll-line {
		position: relative;
		display: block;
		width: 3.2rem;
		height: 1px;
		overflow: hidden;
		background: var(--line-strong);
	}

	.scroll-line::after {
		position: absolute;
		inset: 0;
		background: var(--acid);
		content: '';
		animation: scroll-line 2.3s var(--ease) infinite;
	}

	@keyframes scroll-line {
		0% {
			transform: translateX(-105%);
		}
		55%,
		100% {
			transform: translateX(105%);
		}
	}

	.hero-lede {
		max-width: 38ch;
		font-size: clamp(1.08rem, 1.42vw, 1.4rem);
		font-weight: 400;
		line-height: 1.3;
		letter-spacing: -0.025em;
	}

	.hero-actions {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.5rem;
		min-width: 10.4rem;
	}

	.button {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding: 0.83rem 0.95rem;
		border: 1px solid var(--line-strong);
		font-family: var(--mono);
		font-size: 0.66rem;
		font-weight: 600;
		letter-spacing: 0.07em;
		text-transform: uppercase;
		transition:
			background-color 220ms ease,
			color 220ms ease,
			border-color 220ms ease,
			transform 220ms var(--ease);
	}

	.button:hover {
		transform: translateY(-2px);
	}

	.button--solid {
		border-color: var(--acid);
		background: var(--acid);
		color: var(--ink);
	}

	.button--solid:hover {
		border-color: var(--paper);
		background: var(--paper);
	}

	.button--ghost:hover {
		border-color: var(--acid);
		background: var(--acid);
		color: var(--ink);
	}

	/* ---------- Ticker ---------- */
	.ticker {
		position: relative;
		z-index: 2;
		overflow: hidden;
		border-block: 1px solid var(--ink);
		background: var(--acid);
		color: var(--ink);
		transform: rotate(-1deg);
		transform-origin: center;
	}

	.ticker-track {
		display: flex;
		width: max-content;
		animation: ticker 29s linear infinite;
	}

	.ticker-group {
		display: flex;
		flex-shrink: 0;
		align-items: center;
		gap: clamp(1.2rem, 2.4vw, 2.8rem);
		padding: 0.72rem clamp(1.2rem, 2.4vw, 2.8rem) 0.78rem;
	}

	.ticker-group > span:not(.ticker-star) {
		font-size: clamp(1rem, 1.8vw, 1.55rem);
		font-weight: 800;
		font-stretch: 88%;
		line-height: 1;
		letter-spacing: -0.035em;
		text-transform: uppercase;
		white-space: nowrap;
	}

	.ticker-star {
		font-size: clamp(1rem, 1.8vw, 1.5rem);
		line-height: 1;
	}

	.ticker:hover .ticker-track {
		animation-play-state: paused;
	}

	@keyframes ticker {
		to {
			transform: translateX(-50%);
		}
	}

	/* ---------- Thesis ---------- */
	.thesis {
		background: var(--paper);
		color: var(--ink);
		border-top: 1px solid var(--ink);
	}

	.thesis-grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: clamp(3rem, 8vw, 9rem);
		align-items: start;
	}

	.thesis-heading-wrap {
		position: sticky;
		top: 7.5rem;
	}

	.thesis-kicker {
		margin-bottom: 1.4rem;
		color: rgba(10, 10, 11, 0.6);
	}

	.thesis-title {
		font-size: clamp(4rem, 8.7vw, 10.2rem);
	}

	.thesis-title span {
		color: transparent;
		-webkit-text-stroke: 1.5px var(--ink);
	}

	.thesis-note {
		max-width: 24rem;
		margin-top: 2.2rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--line-dark);
		font-family: var(--mono);
		font-size: 0.66rem;
		line-height: 1.5;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: rgba(10, 10, 11, 0.62);
	}

	.thesis-body {
		padding-top: clamp(0rem, 4vw, 3.5rem);
	}

	.thesis-lead {
		max-width: 17ch;
		margin-bottom: 1.6rem;
		font-size: clamp(1.8rem, 3.2vw, 3.4rem);
		font-weight: 600;
		line-height: 1.02;
		letter-spacing: -0.05em;
	}

	.thesis-body > p:not(.thesis-lead) {
		max-width: 37rem;
		font-size: clamp(1rem, 1.25vw, 1.16rem);
		line-height: 1.55;
		color: rgba(10, 10, 11, 0.72);
	}

	.principles {
		display: grid;
		margin-top: clamp(2.5rem, 5vw, 4.5rem);
		border-top: 1px solid var(--line-dark);
	}

	.principle {
		display: grid;
		grid-template-columns: 2.6rem 1fr;
		gap: 0.3rem 1rem;
		padding-block: 1.25rem;
		border-bottom: 1px solid var(--line-dark);
	}

	.principle-number {
		grid-row: span 2;
		padding-top: 0.25rem;
		color: rgba(10, 10, 11, 0.5);
	}

	.principle h3 {
		font-size: clamp(1.2rem, 1.7vw, 1.55rem);
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.035em;
	}

	.principle p {
		max-width: 34rem;
		font-size: 0.94rem;
		line-height: 1.5;
		color: rgba(10, 10, 11, 0.64);
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin-top: clamp(4rem, 8vw, 8rem);
		border-top: 1px solid var(--line-dark);
		border-bottom: 1px solid var(--line-dark);
	}

	.stat {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1.4rem 1.2rem 1.5rem;
		border-right: 1px solid var(--line-dark);
	}

	.stat:first-child {
		padding-left: 0;
	}

	.stat:last-child {
		border-right: 0;
	}

	.stat-value {
		font-size: clamp(2.8rem, 5vw, 5.6rem);
		font-weight: 800;
		font-stretch: 88%;
		line-height: 0.85;
		letter-spacing: -0.06em;
	}

	.stat-label {
		color: rgba(10, 10, 11, 0.56);
	}

	/* ---------- Work ---------- */
	.work {
		padding-top: clamp(6rem, 11vw, 11rem);
	}

	.work-heading {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		gap: 3rem;
		align-items: end;
		margin-bottom: clamp(3rem, 6vw, 5.5rem);
	}

	.work-heading h2 {
		font-size: clamp(4rem, 9.5vw, 11rem);
	}

	.work-heading p {
		max-width: 30ch;
		padding-bottom: 0.25rem;
		font-size: clamp(1rem, 1.3vw, 1.18rem);
		line-height: 1.45;
		color: var(--paper-dim);
	}

	.work-grid {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: clamp(1.2rem, 2.4vw, 2.6rem);
	}

	.project {
		position: relative;
		display: flex;
		flex-direction: column;
	}

	.project-nocturne {
		grid-column: span 7;
	}

	.project-halftone {
		grid-column: span 5;
	}

	.project-superbloom {
		grid-column: 1 / -1;
		margin-top: clamp(1rem, 3vw, 3rem);
	}

	.project-art {
		position: relative;
		overflow: hidden;
		aspect-ratio: 4 / 3;
		border: 1px solid var(--line-strong);
		isolation: isolate;
	}

	.project-superbloom .project-art {
		aspect-ratio: 2.45 / 1;
	}

	.art-code,
	.art-clock {
		position: absolute;
		z-index: 6;
		top: 1rem;
		color: rgba(242, 237, 225, 0.76);
	}

	.art-code {
		left: 1rem;
	}

	.art-clock {
		right: 1rem;
		text-align: right;
	}

	.project-meta {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		padding-top: 0.95rem;
		border-color: var(--line);
	}

	.project-meta h3 {
		font-size: clamp(1.65rem, 2.6vw, 2.6rem);
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.04em;
		text-transform: uppercase;
	}

	.project-meta p {
		margin-top: 0.32rem;
		color: var(--paper-dim);
	}

	.project-year {
		padding-top: 0.25rem;
		color: var(--paper-dim);
	}

	/* Nocturne artwork */
	.art-nocturne {
		background:
			radial-gradient(circle at 52% 38%, rgba(76, 58, 130, 0.5), transparent 34%),
			linear-gradient(145deg, #161321, #07070a 70%);
	}

	.nocturne-glow {
		position: absolute;
		left: 50%;
		top: 46%;
		width: 52%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: rgba(140, 188, 255, 0.22);
		filter: blur(55px);
		transform: translate(-50%, -50%);
		transition: transform 900ms var(--ease);
	}

	.nocturne-orb {
		position: absolute;
		left: 50%;
		top: 44%;
		width: 37%;
		aspect-ratio: 1;
		border-radius: 50%;
		background:
			radial-gradient(
				circle at 34% 27%,
				rgba(242, 237, 225, 0.95) 0 1.5%,
				rgba(242, 237, 225, 0.22) 9%,
				transparent 29%
			),
			radial-gradient(circle at 66% 72%, rgba(255, 91, 53, 0.42), transparent 34%),
			linear-gradient(135deg, #8570dc 0%, #35275d 42%, #0b0912 76%);
		box-shadow:
			inset -1.8rem -2.4rem 3.8rem rgba(0, 0, 0, 0.75),
			0 0 5rem rgba(140, 188, 255, 0.17);
		transform: translate(-50%, -50%);
		transition: transform 900ms var(--ease);
	}

	.nocturne-orbit {
		position: absolute;
		z-index: 3;
		left: 50%;
		top: 44%;
		width: 67%;
		aspect-ratio: 2.5;
		border: 1px solid rgba(242, 237, 225, 0.22);
		border-radius: 50%;
		transform: translate(-50%, -50%) rotate(-18deg);
		transition: transform 1100ms var(--ease);
	}

	.nocturne-orbit-b {
		width: 81%;
		aspect-ratio: 3.2;
		transform: translate(-50%, -50%) rotate(26deg);
		border-color: rgba(217, 255, 63, 0.24);
	}

	.nocturne-wave {
		position: absolute;
		z-index: 4;
		left: 7%;
		bottom: 16%;
		display: flex;
		align-items: center;
		gap: 0.2rem;
		width: 24%;
		height: 15%;
		opacity: 0.7;
	}

	.nocturne-wave span {
		width: 100%;
		height: var(--h);
		min-height: 1px;
		background: linear-gradient(to top, var(--orange), var(--acid));
		animation: wave-pulse 1.7s ease-in-out var(--d) infinite alternate;
		transform-origin: center;
	}

	@keyframes wave-pulse {
		to {
			transform: scaleY(0.45);
			opacity: 0.5;
		}
	}

	.nocturne-type {
		position: absolute;
		z-index: 5;
		left: 1rem;
		bottom: -0.02em;
		font-size: clamp(3rem, 6.2vw, 7.8rem);
		font-weight: 800;
		font-stretch: 85%;
		line-height: 0.74;
		letter-spacing: -0.07em;
		text-transform: uppercase;
		color: transparent;
		-webkit-text-stroke: 1px rgba(242, 237, 225, 0.64);
		transition: transform 700ms var(--ease);
		white-space: nowrap;
	}

	.project-nocturne:hover .nocturne-orb {
		transform: translate(-50%, -50%) scale(1.08) rotate(8deg);
	}

	.project-nocturne:hover .nocturne-orbit-a {
		transform: translate(-50%, -50%) rotate(12deg) scale(1.03);
	}

	.project-nocturne:hover .nocturne-orbit-b {
		transform: translate(-50%, -50%) rotate(-8deg) scale(1.04);
	}

	.project-nocturne:hover .nocturne-glow {
		transform: translate(-50%, -50%) scale(1.18);
	}

	.project-nocturne:hover .nocturne-type {
		transform: translateX(0.25rem);
	}

	/* Halftone artwork */
	.art-halftone {
		background:
			radial-gradient(circle at 50% 45%, rgba(242, 237, 225, 0.3), transparent 51%),
			var(--orange);
	}

	.halftone-disc {
		position: absolute;
		left: 50%;
		top: 46%;
		width: 57%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: conic-gradient(from 90deg, var(--acid), var(--paper), var(--violet), var(--acid));
		filter: saturate(0.8);
		transform: translate(-50%, -50%);
		transition: transform 900ms var(--ease);
	}

	.halftone-disc::after {
		position: absolute;
		inset: 12%;
		border: 1px solid rgba(10, 10, 11, 0.7);
		border-radius: 50%;
		content: '';
	}

	.halftone-type {
		position: absolute;
		z-index: 4;
		right: 0.9rem;
		bottom: 0.2rem;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		font-size: clamp(3.2rem, 6.6vw, 8.4rem);
		font-weight: 800;
		font-stretch: 83%;
		line-height: 0.65;
		letter-spacing: -0.075em;
		text-transform: uppercase;
	}

	.halftone-type span:first-child {
		color: var(--paper);
	}

	.halftone-type span:last-child {
		color: var(--ink);
	}

	.halftone-dots {
		position: absolute;
		z-index: 5;
		inset: 0;
		background-image: radial-gradient(circle, rgba(10, 10, 11, 0.92) 1.3px, transparent 1.5px);
		background-size: 9px 9px;
		mask-image: radial-gradient(circle at 50% 45%, transparent 0 20%, black 68%);
		mix-blend-mode: multiply;
		opacity: 0.72;
		transition: transform 900ms var(--ease);
	}

	.halftone-caption {
		position: absolute;
		z-index: 6;
		left: 1rem;
		bottom: 1rem;
		max-width: 9rem;
		color: var(--ink);
	}

	.project-halftone:hover .halftone-disc {
		transform: translate(-50%, -50%) scale(1.1) rotate(22deg);
	}

	.project-halftone:hover .halftone-dots {
		transform: scale(1.05) rotate(2deg);
	}

	/* Superbloom artwork */
	.art-superbloom {
		background:
			radial-gradient(circle at 70% 35%, rgba(217, 255, 63, 0.55), transparent 23%),
			linear-gradient(115deg, #a98ef7, #c9b9ff 52%, #a78bf4);
	}

	.superbloom-sun {
		position: absolute;
		right: 19%;
		top: 44%;
		width: 12%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--orange);
		filter: blur(1px);
		box-shadow: 0 0 4rem rgba(255, 91, 53, 0.55);
	}

	.flower {
		position: absolute;
		z-index: 2;
		width: 21%;
		height: auto;
		transition: transform 1100ms var(--ease);
	}

	.flower-a {
		left: 4%;
		top: 9%;
		transform: rotate(-12deg);
	}

	.flower-b {
		right: 4%;
		bottom: -14%;
		width: 28%;
		transform: rotate(14deg);
	}

	.superbloom-copy {
		position: absolute;
		z-index: 3;
		top: 50%;
		left: 50%;
		display: flex;
		align-items: baseline;
		color: var(--ink);
		font-size: clamp(4rem, 12vw, 15rem);
		font-weight: 800;
		font-stretch: 85%;
		line-height: 0.72;
		letter-spacing: -0.08em;
		text-transform: uppercase;
		transform: translate(-50%, -50%);
		white-space: nowrap;
	}

	.superbloom-copy span:last-child {
		color: transparent;
		-webkit-text-stroke: 1.5px var(--ink);
	}

	.superbloom-caption {
		position: absolute;
		z-index: 6;
		right: 1rem;
		bottom: 1rem;
		max-width: 10rem;
		color: var(--ink);
		text-align: right;
	}

	.project-superbloom:hover .flower-a {
		transform: rotate(2deg) scale(1.06);
	}

	.project-superbloom:hover .flower-b {
		transform: rotate(24deg) scale(1.08);
	}

	.work-footnote {
		max-width: none;
		margin-top: clamp(2rem, 4vw, 4rem);
		padding-top: 1rem;
		border-top: 1px solid var(--line);
		font-family: var(--mono);
		font-size: 0.68rem;
		line-height: 1.55;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: rgba(242, 237, 225, 0.52);
	}

	/* ---------- Toolkit ---------- */
	.toolkit {
		background: var(--paper);
		color: var(--ink);
		border-top: 1px solid var(--ink);
	}

	.toolkit-heading {
		display: grid;
		grid-template-columns: 1.25fr 0.75fr;
		gap: 3rem;
		align-items: end;
		margin-bottom: clamp(3rem, 6vw, 5.5rem);
	}

	.toolkit-heading h2 {
		font-size: clamp(4rem, 9vw, 10.5rem);
	}

	.toolkit-heading h2 em {
		color: transparent;
		-webkit-text-stroke: 1.5px var(--ink);
	}

	.toolkit-heading p {
		max-width: 30ch;
		padding-bottom: 0.25rem;
		font-size: clamp(1rem, 1.3vw, 1.18rem);
		line-height: 1.45;
		color: rgba(10, 10, 11, 0.67);
	}

	.capabilities {
		border-top: 1px solid var(--line-dark-strong);
	}

	.capability {
		border-bottom: 1px solid var(--line-dark-strong);
	}

	.capability summary {
		display: grid;
		grid-template-columns: 4rem 1fr auto;
		align-items: center;
		gap: 1rem;
		padding-block: clamp(1.3rem, 2.6vw, 2.2rem);
		cursor: pointer;
		list-style: none;
	}

	.capability summary::-webkit-details-marker {
		display: none;
	}

	.capability-number {
		color: rgba(10, 10, 11, 0.48);
	}

	.capability-title {
		font-size: clamp(2rem, 4.6vw, 5rem);
		font-weight: 700;
		font-stretch: 88%;
		line-height: 0.9;
		letter-spacing: -0.055em;
		text-transform: uppercase;
		transition: transform 300ms var(--ease);
	}

	.capability summary:hover .capability-title {
		transform: translateX(0.35rem);
	}

	.capability-plus {
		position: relative;
		display: block;
		width: 2.5rem;
		aspect-ratio: 1;
		border: 1px solid var(--line-dark-strong);
		border-radius: 50%;
		transition:
			background-color 260ms ease,
			transform 320ms var(--ease);
	}

	.capability-plus i {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0.8rem;
		height: 1px;
		background: var(--ink);
		transform: translate(-50%, -50%);
	}

	.capability-plus i:last-child {
		transform: translate(-50%, -50%) rotate(90deg);
	}

	.capability[open] .capability-plus {
		background: var(--acid);
		transform: rotate(45deg);
	}

	.capability-body {
		display: flex;
		flex-direction: column;
		padding-bottom: 2rem;
		padding-left: 5rem;
		animation: capability-in 360ms var(--ease) both;
	}

	@keyframes capability-in {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.capability-body p {
		max-width: 43rem;
		font-size: clamp(1rem, 1.28vw, 1.18rem);
		line-height: 1.5;
		color: rgba(10, 10, 11, 0.68);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 1rem;
	}

	.tags li {
		padding: 0.36rem 0.6rem;
		border: 1px solid var(--line-dark-strong);
		font-family: var(--mono);
		font-size: 0.61rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	/* ---------- Engine ---------- */
	.engine {
		background: var(--acid);
		color: var(--ink);
		border-top: 1px solid var(--ink);
		overflow: clip;
	}

	.engine .section-rail {
		border-color: var(--line-dark-strong);
	}

	.engine-grid {
		display: grid;
		grid-template-columns: 1fr minmax(20rem, 0.78fr);
		gap: clamp(3rem, 7vw, 8rem);
		align-items: center;
	}

	.engine-heading .eyebrow {
		margin-bottom: 1.5rem;
		color: rgba(10, 10, 11, 0.58);
	}

	.engine-heading h2 {
		font-size: clamp(3.5rem, 7.4vw, 8.5rem);
	}

	.engine-heading h2 em {
		color: transparent;
		-webkit-text-stroke: 1.5px var(--ink);
	}

	.engine-note {
		max-width: 35rem;
		margin-top: 2rem;
		font-size: clamp(1rem, 1.2vw, 1.14rem);
		line-height: 1.5;
		color: rgba(10, 10, 11, 0.66);
	}

	.machine {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: 30rem;
		padding: 1.15rem;
		background:
			radial-gradient(circle at 80% 10%, rgba(217, 255, 63, 0.14), transparent 40%),
			radial-gradient(circle at 10% 90%, rgba(255, 91, 53, 0.18), transparent 45%),
			var(--ink);
		color: var(--paper);
		box-shadow: 0.8rem 0.8rem 0 var(--ink);
	}

	.machine-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.8rem;
		border-bottom: 1px solid var(--line);
		color: rgba(242, 237, 225, 0.62);
	}

	.machine-output {
		display: flex;
		flex: 1;
		flex-direction: column;
		justify-content: center;
		padding-block: 2rem;
	}

	.idea-label {
		margin-bottom: 1rem;
		color: var(--acid);
	}

	.idea-text {
		max-width: 22ch;
		font-family: var(--serif);
		font-size: clamp(2rem, 3.4vw, 3.45rem);
		font-style: italic;
		font-weight: 400;
		line-height: 1.02;
		letter-spacing: -0.03em;
		animation: idea-in 520ms var(--ease) both;
	}

	@keyframes idea-in {
		from {
			opacity: 0;
			transform: translateY(16px) rotate(1deg);
			filter: blur(5px);
		}
		to {
			opacity: 1;
			transform: translateY(0) rotate(0);
			filter: blur(0);
		}
	}

	.idea-button {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		width: 100%;
		padding: 1rem 1.05rem;
		background: var(--acid);
		color: var(--ink);
		cursor: pointer;
		font-family: var(--mono);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-align: left;
		text-transform: uppercase;
		transition:
			background-color 220ms ease,
			transform 220ms var(--ease);
	}

	.idea-button:hover {
		background: var(--paper);
		transform: translateY(-2px);
	}

	.idea-button:active {
		transform: translateY(0);
	}

	.idea-button-icon {
		font-size: 1.5rem;
		line-height: 1;
		transition: transform 500ms var(--ease);
	}

	.idea-button:hover .idea-button-icon {
		transform: rotate(90deg);
	}

	.machine-fineprint {
		padding-top: 0.85rem;
		color: rgba(242, 237, 225, 0.46);
	}

	/* ---------- Contact ---------- */
	.contact {
		min-height: 88svh;
		padding-bottom: 0;
		overflow: clip;
	}

	.contact::before {
		position: absolute;
		z-index: -1;
		right: -15%;
		bottom: -12%;
		width: min(55vw, 46rem);
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(217, 255, 63, 0.14), transparent 67%);
		filter: blur(20px);
		content: '';
		pointer-events: none;
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1.18fr 0.82fr;
		gap: clamp(3rem, 7vw, 8rem);
		align-items: end;
	}

	.contact-heading .eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		margin-bottom: 1.5rem;
		color: var(--acid);
	}

	.contact-title {
		font-size: clamp(4rem, 10vw, 12rem);
	}

	.contact-title em {
		color: var(--acid);
	}

	.contact-body {
		padding-bottom: 0.4rem;
	}

	.contact-lead {
		max-width: 16ch;
		margin-bottom: 1.3rem;
		font-size: clamp(1.6rem, 2.4vw, 2.4rem);
		font-weight: 600;
		line-height: 1.05;
		letter-spacing: -0.045em;
	}

	.contact-body > p:not(.contact-lead) {
		max-width: 32rem;
		font-size: 0.98rem;
		line-height: 1.55;
		color: var(--paper-dim);
	}

	.email-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 2rem;
		padding-block: 1rem;
		border-top: 1px solid var(--line-strong);
		border-bottom: 1px solid var(--line-strong);
		font-size: clamp(1.1rem, 2.2vw, 2rem);
		font-weight: 600;
		letter-spacing: -0.04em;
		transition:
			color 240ms ease,
			padding 300ms var(--ease);
	}

	.email-link span:last-child {
		font-size: 1.4em;
		font-weight: 400;
		transition: transform 300ms var(--ease);
	}

	.email-link:hover {
		padding-inline: 0.6rem;
		color: var(--acid);
	}

	.email-link:hover span:last-child {
		transform: translate(0.2rem, -0.2rem);
	}

	.contact-meta {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin-top: clamp(4rem, 8vw, 8rem);
		border-top: 1px solid var(--line);
	}

	.contact-meta > div {
		padding: 1.15rem 1.2rem 1.35rem;
		border-right: 1px solid var(--line);
	}

	.contact-meta > div:first-child {
		padding-left: 0;
	}

	.contact-meta > div:last-child {
		border-right: 0;
	}

	.contact-meta span {
		color: var(--paper-dim);
	}

	.contact-meta p {
		margin-top: 0.35rem;
		font-size: 0.9rem;
		line-height: 1.3;
	}

	/* ---------- Footer ---------- */
	.site-footer {
		position: relative;
		z-index: 1;
		border-top: 1px solid var(--line);
		background: rgba(10, 10, 11, 0.76);
	}

	.footer-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		padding-block: clamp(2rem, 4vw, 3.5rem);
	}

	.footer-brand {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		font-size: clamp(1.4rem, 3vw, 3rem);
		font-weight: 700;
		letter-spacing: -0.05em;
		text-transform: uppercase;
	}

	.footer-brand span:last-child {
		color: var(--acid);
		font-size: 0.8em;
	}

	.back-to-top {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.65rem 0.8rem;
		border: 1px solid var(--line-strong);
		font-family: var(--mono);
		font-size: 0.63rem;
		letter-spacing: 0.07em;
		text-transform: uppercase;
		transition:
			background-color 220ms ease,
			color 220ms ease,
			border-color 220ms ease;
	}

	.back-to-top:hover {
		border-color: var(--acid);
		background: var(--acid);
		color: var(--ink);
	}

	.footer-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding-block: 0.85rem 1rem;
		border-top: 1px solid var(--line);
		color: var(--paper-dim);
	}

	.footer-clock {
		font-variant-numeric: tabular-nums;
	}

	/* ---------- Responsive ---------- */
	@media (max-width: 1100px) {
		.desktop-nav {
			gap: 1rem;
		}

		.hero-side-note {
			display: none;
		}

		.thesis-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.thesis-heading-wrap {
			position: static;
		}

		.thesis-lead {
			max-width: 22ch;
		}

		.engine-grid {
			grid-template-columns: 1fr;
		}

		.machine {
			min-height: 26rem;
		}
	}

	@media (max-width: 900px) {
		.site-header {
			grid-template-columns: 1fr auto;
		}

		.desktop-nav {
			display: none;
		}

		.menu-button {
			display: inline-flex;
		}

		.hero-seal {
			top: 1rem;
		}

		.hero-line-c {
			font-size: 0.78em;
		}

		.hero-bottom {
			grid-template-columns: 1fr 1fr;
		}

		.hero-index {
			grid-column: 1 / -1;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 2rem;
		}

		.hero-actions {
			min-width: 0;
		}

		.work-heading,
		.toolkit-heading {
			grid-template-columns: 1fr;
			gap: 1.4rem;
		}

		.work-heading p,
		.toolkit-heading p {
			max-width: 34rem;
		}

		.project-nocturne,
		.project-halftone {
			grid-column: 1 / -1;
		}

		.project-halftone .project-art {
			aspect-ratio: 1.7 / 1;
		}

		.halftone-type {
			font-size: clamp(4rem, 13vw, 8rem);
		}

		.project-superbloom .project-art {
			aspect-ratio: 1.65 / 1;
		}

		.superbloom-copy {
			font-size: clamp(4rem, 14vw, 10rem);
		}

		.stats {
			grid-template-columns: repeat(2, 1fr);
		}

		.stat:nth-child(2) {
			border-right: 0;
		}

		.stat:nth-child(3) {
			padding-left: 0;
			border-top: 1px solid var(--line-dark);
		}

		.stat:nth-child(4) {
			border-top: 1px solid var(--line-dark);
		}

		.contact-grid {
			grid-template-columns: 1fr;
			align-items: start;
			gap: 2.5rem;
		}

		.contact-meta {
			grid-template-columns: repeat(2, 1fr);
		}

		.contact-meta > div:nth-child(2) {
			border-right: 0;
		}

		.contact-meta > div:nth-child(3),
		.contact-meta > div:nth-child(4) {
			border-top: 1px solid var(--line);
		}

		.contact-meta > div:nth-child(3) {
			padding-left: 0;
		}
	}

	@media (max-width: 640px) {
		.site-header {
			padding-block: 0.85rem;
		}

		.site-header.is-scrolled {
			padding-block: 0.58rem;
		}

		.brand-name {
			display: none;
		}

		.brand-mark {
			width: 2.2rem;
		}

		.header-cta {
			display: none;
		}

		.hero {
			padding-top: 6.5rem;
		}

		.hero-top .hero-status {
			display: none;
		}

		.hero-stage {
			padding-block: 3rem 2.8rem;
		}

		.hero-seal {
			top: 0.6rem;
			right: var(--gutter);
			width: 4.8rem;
		}

		.hero-title {
			font-size: clamp(3.4rem, 18vw, 7rem);
			line-height: 0.75;
		}

		.hero-line-b {
			text-align: left;
		}

		.hero-line-c {
			justify-content: flex-start;
			font-size: 0.82em;
		}

		.hero-sticker {
			display: none;
		}

		.hero-bottom {
			grid-template-columns: 1fr;
			gap: 1.2rem;
		}

		.hero-index {
			grid-column: auto;
			order: 3;
			margin-top: 0.5rem;
		}

		.hero-lede {
			max-width: 34ch;
			font-size: 1.15rem;
		}

		.hero-actions {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 0.45rem;
		}

		.button {
			gap: 0.6rem;
			padding: 0.78rem 0.72rem;
			font-size: 0.6rem;
		}

		.scroll-cue {
			display: none;
		}

		.thesis-title {
			font-size: clamp(3.35rem, 16vw, 6rem);
		}

		.thesis-lead {
			font-size: 1.72rem;
		}

		.principle {
			grid-template-columns: 1.8rem 1fr;
		}

		.project-superbloom .project-art,
		.project-halftone .project-art {
			aspect-ratio: 1.15 / 1;
		}

		.superbloom-copy {
			font-size: clamp(3rem, 15.5vw, 6.5rem);
		}

		.superbloom-caption {
			max-width: 7rem;
			font-size: 0.55rem;
		}

		.flower-a {
			width: 32%;
			left: 2%;
		}

		.flower-b {
			width: 38%;
			right: 2%;
		}

		.nocturne-type {
			font-size: clamp(2.6rem, 13vw, 5rem);
		}

		.art-clock {
			display: none;
		}

		.stats {
			grid-template-columns: 1fr 1fr;
		}

		.stat {
			padding: 1rem 0.8rem 1.15rem;
		}

		.stat-value {
			font-size: 3rem;
		}

		.capability summary {
			grid-template-columns: 2.2rem 1fr auto;
			padding-block: 1.1rem;
		}

		.capability-plus {
			width: 2rem;
		}

		.capability-body {
			padding-left: 3.2rem;
		}

		.capability-body p {
			font-size: 0.95rem;
		}

		.engine-heading h2 {
			font-size: clamp(3.2rem, 14vw, 5.5rem);
		}

		.machine {
			min-height: 26rem;
			padding: 1rem;
			box-shadow: 0.45rem 0.45rem 0 var(--ink);
		}

		.idea-text {
			font-size: clamp(2rem, 9vw, 2.9rem);
		}

		.contact-title {
			font-size: clamp(3.4rem, 16vw, 7rem);
		}

		.contact-meta {
			grid-template-columns: 1fr;
		}

		.contact-meta > div {
			padding-inline: 0;
			border-right: 0;
			border-bottom: 1px solid var(--line);
		}

		.contact-meta > div:last-child {
			border-bottom: 0;
		}

		.menu-footer {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.8rem;
		}

		.footer-bottom {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.4rem;
		}

		.footer-top {
			gap: 1rem;
		}
	}

	@media (max-width: 390px) {
		.hero-title {
			font-size: 18vw;
		}

		.hero-actions {
			grid-template-columns: 1fr;
		}
	}
</style>
