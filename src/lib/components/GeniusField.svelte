<script lang="ts">
	import { onMount } from 'svelte';
	import type { Application as PixiApplication, Graphics as PixiGraphics } from 'pixi.js';

	type Particle = {
		x: number;
		y: number;
		vx: number;
		vy: number;
		radius: number;
		alpha: number;
		color: number;
		phase: number;
		ring: boolean;
	};

	type Spark = {
		x: number;
		y: number;
		vx: number;
		vy: number;
		life: number;
		ttl: number;
		size: number;
		color: number;
	};

	let host: HTMLDivElement;

	onMount(() => {
		let disposed = false;
		let app: PixiApplication | null = null;
		let graphics: PixiGraphics | null = null;
		let resizeFrame = 0;
		let lastTime = performance.now();

		const ink = 0x0a0a0b;
		const cream = 0xf2ede1;
		const acid = 0xd9ff3f;
		const orange = 0xff5b35;
		const violet = 0xbda8ff;
		const palette = [cream, cream, cream, acid, violet, orange];

		const pointer = { x: -9999, y: -9999, active: false };
		let particles: Particle[] = [];
		let sparks: Spark[] = [];

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const random = (min: number, max: number) => min + Math.random() * (max - min);

		function seedParticles(width: number, height: number) {
			const count = Math.max(34, Math.min(92, Math.round((width * height) / 22000)));

			particles = Array.from({ length: count }, (_, index) => ({
				x: random(0, width),
				y: random(0, height),
				vx: random(-0.16, 0.16),
				vy: random(-0.16, 0.16),
				radius: index % 13 === 0 ? random(2.2, 3.1) : random(0.7, 1.7),
				alpha: random(0.22, 0.72),
				color: palette[index % palette.length] ?? cream,
				phase: random(0, Math.PI * 2),
				ring: index % 17 === 0
			}));
		}

		function draw() {
			if (!app || !graphics || disposed) return;

			const now = performance.now();
			const dt = Math.min(0.05, (now - lastTime) / 1000);
			lastTime = now;
			const time = now / 1000;
			const width = app.screen.width;
			const height = app.screen.height;

			graphics.clear();

			if (!reducedMotion) {
				for (const particle of particles) {
					const dx = pointer.x - particle.x;
					const dy = pointer.y - particle.y;
					const distance = Math.hypot(dx, dy);

					if (pointer.active && distance < 240 && distance > 0.1) {
						const pull = (1 - distance / 240) * 0.02;
						particle.vx += (dx / distance) * pull;
						particle.vy += (dy / distance) * pull;
					}

					particle.vx *= 0.982;
					particle.vy *= 0.982;

					particle.x +=
						(particle.vx + Math.cos(time * 0.35 + particle.phase) * 0.1) * dt * 60;
					particle.y +=
						(particle.vy + Math.sin(time * 0.29 + particle.phase) * 0.1) * dt * 60;

					if (particle.x < -18) particle.x = width + 18;
					if (particle.x > width + 18) particle.x = -18;
					if (particle.y < -18) particle.y = height + 18;
					if (particle.y > height + 18) particle.y = -18;
				}
			}

			const connectionDistance = width < 700 ? 96 : 138;

			for (let i = 0; i < particles.length; i += 1) {
				const first = particles[i];
				if (!first) continue;

				for (let j = i + 1; j < particles.length; j += 1) {
					const second = particles[j];
					if (!second) continue;

					const dx = first.x - second.x;
					const dy = first.y - second.y;
					const distance = Math.hypot(dx, dy);

					if (distance < connectionDistance) {
						graphics.moveTo(first.x, first.y).lineTo(second.x, second.y);
					}
				}
			}

			graphics.stroke({ width: 0.65, color: cream, alpha: 0.085 });

			if (pointer.active) {
				for (const particle of particles) {
					const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
					if (distance < 210) {
						graphics.moveTo(pointer.x, pointer.y).lineTo(particle.x, particle.y);
					}
				}

				graphics.stroke({ width: 0.8, color: acid, alpha: 0.2 });
			}

			for (const particle of particles) {
				const pulse = 0.74 + Math.sin(time * 1.2 + particle.phase) * 0.26;
				graphics
					.circle(particle.x, particle.y, particle.radius)
					.fill({ color: particle.color, alpha: particle.alpha * pulse });

				if (particle.ring) {
					graphics.circle(particle.x, particle.y, particle.radius + 4).stroke({
						width: 0.65,
						color: particle.color,
						alpha: 0.18
					});
				}
			}

			if (!reducedMotion) {
				for (const spark of sparks) {
					spark.life -= dt;
					spark.vy += 0.035 * dt * 60;
					spark.vx *= 0.985;
					spark.vy *= 0.985;
					spark.x += spark.vx * dt * 60;
					spark.y += spark.vy * dt * 60;

					const alpha = Math.max(0, spark.life / spark.ttl);
					const radius = Math.max(0.25, spark.size * alpha);

					graphics.circle(spark.x, spark.y, radius).fill({
						color: spark.color,
						alpha: alpha * 0.9
					});
				}

				sparks = sparks.filter((spark) => spark.life > 0);
			}

			if (pointer.active && !reducedMotion) {
				const halo = 21 + Math.sin(time * 2.2) * 3;

				graphics.circle(pointer.x, pointer.y, halo).stroke({
					width: 0.85,
					color: acid,
					alpha: 0.2
				});
				graphics.circle(pointer.x, pointer.y, 3.2).fill({ color: acid, alpha: 0.85 });
			}

			// A barely-there vignette keeps the field from feeling like a flat overlay.
			graphics.circle(width * 0.5, height * 0.5, Math.max(width, height) * 0.72).stroke({
				width: 1,
				color: ink,
				alpha: 0.16
			});
		}

		function handlePointerMove(event: PointerEvent) {
			pointer.x = event.clientX;
			pointer.y = event.clientY;
			pointer.active = true;
		}

		function handlePointerLeave() {
			pointer.active = false;
			pointer.x = -9999;
			pointer.y = -9999;
		}

		function handlePointerDown(event: PointerEvent) {
			if (event.button !== 0 || reducedMotion) return;

			const amount = 9;

			for (let index = 0; index < amount; index += 1) {
				const angle = (Math.PI * 2 * index) / amount + random(-0.25, 0.25);
				const speed = random(0.7, 2.8);

				sparks.push({
					x: event.clientX,
					y: event.clientY,
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					life: random(0.45, 0.95),
					ttl: 0.95,
					size: random(1.2, 3.4),
					color: index % 3 === 0 ? acid : index % 3 === 1 ? orange : cream
				});
			}
		}

		function handleVisibility() {
			if (!app || reducedMotion) return;
			if (document.hidden) app.ticker.stop();
			else app.ticker.start();
		}

		function handleResize() {
			if (!reducedMotion) return;
			cancelAnimationFrame(resizeFrame);
			resizeFrame = requestAnimationFrame(draw);
		}

		(async () => {
			const { Application, Graphics } = await import('pixi.js');

			if (disposed) return;

			const instance = new Application();
			await instance.init({
				resizeTo: window,
				backgroundAlpha: 0,
				antialias: true,
				autoDensity: true,
				resolution: Math.min(window.devicePixelRatio || 1, 2)
			});

			if (disposed) {
				instance.destroy({ removeView: true }, { children: true });
				return;
			}

			app = instance;

			const field = new Graphics();
			graphics = field;
			instance.stage.addChild(field);

			instance.canvas.setAttribute('aria-hidden', 'true');
			instance.canvas.style.position = 'absolute';
			instance.canvas.style.inset = '0';
			instance.canvas.style.display = 'block';
			instance.canvas.style.width = '100%';
			instance.canvas.style.height = '100%';
			host.appendChild(instance.canvas);

			seedParticles(instance.screen.width, instance.screen.height);
			draw();

			if (!reducedMotion) {
				instance.ticker.add(draw);
				window.addEventListener('pointermove', handlePointerMove, { passive: true });
				window.addEventListener('pointerdown', handlePointerDown, { passive: true });
				document.documentElement.addEventListener('pointerleave', handlePointerLeave);
				window.addEventListener('blur', handlePointerLeave);
				document.addEventListener('visibilitychange', handleVisibility);
			}

			window.addEventListener('resize', handleResize);
		})();

		return () => {
			disposed = true;
			cancelAnimationFrame(resizeFrame);
			window.removeEventListener('pointermove', handlePointerMove);
			window.removeEventListener('pointerdown', handlePointerDown);
			document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
			window.removeEventListener('blur', handlePointerLeave);
			document.removeEventListener('visibilitychange', handleVisibility);
			window.removeEventListener('resize', handleResize);

			if (app) {
				app.ticker.stop();
				app.destroy({ removeView: true }, { children: true });
				app = null;
			}
		};
	});
</script>

<div class="genius-field" bind:this={host} aria-hidden="true"></div>

<style>
	.genius-field {
		position: fixed;
		z-index: 0;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		opacity: 0.9;
		mask-image: linear-gradient(to bottom, black 0%, black 72%, transparent 100%);
	}
</style>
