<div class="seal" aria-hidden="true">
	<svg viewBox="0 0 200 200">
		<defs>
			<path
				id="seal-ring"
				d="M100,100 m-77,0 a77,77 0 1,1 154,0 a77,77 0 1,1 -154,0"
				fill="none"
			/>
		</defs>
		<circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" stroke-width="1.25" />
		<circle
			cx="100"
			cy="100"
			r="71"
			fill="none"
			stroke="currentColor"
			stroke-width="1.25"
		/>
		<g class="seal-ring">
			<text fill="currentColor" font-size="11.2" font-weight="600" letter-spacing="1.2">
				<textPath href="#seal-ring" startOffset="50%" text-anchor="middle">
					CERTIFIED GENIUS • DEREK LOCHINSKI • GOOD IDEAS ONLY •
				</textPath>
			</text>
		</g>
		<g
			fill="none"
			stroke="currentColor"
			stroke-linecap="round"
			stroke-width="7"
		>
			<path d="M100 61v78M61 100h78M72.4 72.4l55.2 55.2M127.6 72.4l-55.2 55.2" />
		</g>
		<circle cx="100" cy="100" r="8" fill="var(--orange)" />
	</svg>
</div>

<style>
	.seal {
		width: 100%;
		color: var(--acid);
		filter: drop-shadow(0 0 24px rgba(217, 255, 63, 0.12));
	}

	svg {
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.seal-ring {
		transform-box: fill-box;
		transform-origin: center;
		animation: seal-spin 26s linear infinite;
	}

	text {
		font-family: var(--mono);
		text-transform: uppercase;
	}

	@keyframes seal-spin {
		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.seal-ring {
			animation: none;
		}
	}
</style>
