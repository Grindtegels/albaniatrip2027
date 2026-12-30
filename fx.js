/* FX kit for Albania Trip 2027. Plain script, no dependencies: window.FX */
(function () {
	'use strict';

	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const mouse = matchMedia('(hover: hover) and (pointer: fine)');
	const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
	const nl = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 0 });
	const make = (tag, cls) => Object.assign(document.createElement(tag), { className: cls });
	const attr = (el, list) => { for (const k in list) el.setAttribute(k, list[k]); };

	// Interface texts; change them before calling anything.
	const labels = {
		close: 'Sluiten', prev: 'Vorige foto', next: 'Volgende foto', gallery: 'Fotogalerij',
		source: 'Bron', photo: 'Foto', elevation: 'Hoogteprofiel van de route',
	};

	const CROSS = 'M12 3.91C11.84 3.76 11.31 3.14 11.17 3.05C11.12 2.99 11.09 2.96 11.16 2.93C11.24 2.9 11.4 2.87 11.52 2.85C11.2 2.53 10.93 2.43 10.32 2.26C10.47 2.19 10.61 2.22 11.04 2.2C10.88 1.96 10.48 1.58 9.98 1.4C10.32 1.17 10.38 1.15 10.71 0.88C10.14 0.84 9.66 0.73 9.18 0.59C8.87 0.44 8.44 0.32 8.23 0.32C7.86 0.31 7.26 0.44 7.27 0.72C6.25 0.54 6.14 0.96 6.2 1.33C6.3 1.19 6.41 1.11 6.51 1.09C6.65 1.07 6.78 1.12 6.94 1.21C7.08 1.29 7.24 1.44 7.31 1.52C6.95 1.61 6.67 1.55 6.39 1.51C6.25 1.49 6.05 1.4 5.94 1.32C5.83 1.24 5.79 1.17 5.61 0.98C5.39 0.76 5.16 0.82 5.23 1.16C5.4 1.48 5.67 1.62 6.02 1.68C6.19 1.7 6.44 1.76 6.72 1.76C7 1.76 7.31 1.73 7.49 1.76C7.38 1.82 7.27 1.94 7.03 1.98C6.8 2.03 6.44 1.84 6.22 1.79C6.25 1.98 6.48 2.15 6.94 2.24C7.69 2.4 8.32 2.53 8.72 2.75C9.14 2.97 9.4 3.25 9.58 3.47C9.95 3.91 9.98 4.25 10 4.32C10.08 5.02 9.83 5.41 9.38 5.53C9.15 5.59 8.75 5.48 8.6 5.3C8.45 5.13 8.31 4.84 8.35 4.37C8.39 4.19 8.6 3.71 8.42 3.61C7.6 3.16 6.6 2.7 5.89 2.43C5.69 2.35 5.52 2.62 5.46 2.72C4.24 2.58 3.14 1.75 2.64 0.87C2.3 0.27 1.74 0.87 1.84 1.43C1.99 2.07 2.47 2.53 3.05 2.85C3.64 3.18 4.38 3.5 5.14 3.49C5.55 3.56 5.54 4.08 5.06 4.18C4.1 4.19 3.35 4.16 2.63 3.47C2.09 2.98 1.78 3.57 1.94 3.9C2.2 4.93 3.67 5.22 5.16 4.89C5.74 4.79 5.4 5.41 5.23 5.42C4.61 5.86 3.5 6.3 2.52 5.41C2.07 5.07 1.76 5.36 1.93 5.86C2.37 7.15 4.03 6.87 5.18 6.24C5.47 6.07 5.73 6.46 5.38 6.75C3.95 7.74 3.24 7.75 2.6 7.37C1.8 7.06 1.73 7.94 2.21 8.23C2.74 8.56 4.09 8.32 5.08 7.7C5.5 7.38 5.52 7.87 5.25 8.07C4.07 9.08 3.61 9.35 2.39 9.18C1.79 9.13 1.79 9.89 2.27 10.17C2.92 10.57 4.19 9.91 5.18 9.09C5.6 8.87 5.67 9.24 5.46 9.67C4.86 10.43 4.29 10.88 3.74 11.09C3.2 11.29 2.67 11.26 2.3 11.13C1.85 10.97 1.79 11.45 2.04 11.87C2.19 12.13 2.82 12.21 3.49 11.98C4.17 11.74 4.89 11.18 5.39 10.52C5.83 10.14 5.77 10.65 5.57 11C4.57 12.58 3.67 13.16 2.47 13.06C1.93 12.97 1.81 13.39 2.15 13.77C2.75 14.26 3.49 14.25 4.14 13.76C4.72 13.2 5.83 12 6.41 11.36C6.82 11.03 6.95 11.35 6.83 12.02C6.72 12.39 6.44 12.79 5.7 13.09C5.19 13.37 5.58 13.77 5.95 13.78C6.17 13.79 6.6 13.54 6.92 13.18C7.35 12.69 7.37 12.37 7.61 11.62C7.83 11.25 8.23 11.42 8.23 11.8C8.04 12.56 7.88 12.69 7.49 13C7.12 13.35 7.75 13.46 7.96 13.32C8.57 12.91 8.79 12.38 9 11.89C9.15 11.54 9.58 11.71 9.38 12.28C8.91 13.65 8.12 14.19 6.76 14.46C6.62 14.49 6.53 14.57 6.59 14.73C6.77 14.92 6.95 15.09 7.13 15.28C6.29 15.53 5.61 15.67 4.76 15.91C4.35 15.64 4.01 15.41 3.6 15.14C3.49 14.88 3.44 14.49 2.83 14.77C2.41 14.57 2.22 14.65 1.99 14.84C2.32 14.85 2.47 14.94 2.59 15.09C2.77 15.54 3.16 15.59 3.56 15.46C3.82 15.68 3.96 15.84 4.22 16.06C3.73 16.05 3.39 16.04 2.91 16.02C2.44 15.53 2.07 15.56 1.74 15.94C1.49 15.99 1.39 15.99 1.21 16.3C1.49 16.18 1.65 16.15 1.77 16.27C2.26 16.56 2.59 16.49 2.83 16.27C3.3 16.3 3.73 16.33 4.21 16.36C4.04 16.51 3.79 16.58 3.62 16.73C2.9 16.53 2.53 16.8 2.41 17.39C2.32 17.62 2.27 17.87 2.31 18.11C2.38 17.89 2.49 17.68 2.69 17.56C3.33 17.72 3.57 17.47 3.61 17.09C3.91 16.83 4.38 16.78 4.68 16.53C5.04 16.64 5.21 16.71 5.57 16.82C5.7 17.22 5.99 17.37 6.46 17.27C7.03 17.28 6.92 17.52 6.97 17.7C7.12 17.43 7.12 17.18 6.77 16.94C6.64 16.6 6.36 16.45 6 16.64C5.65 16.55 5.57 16.41 5.22 16.31C6.09 16.04 6.7 15.97 7.57 15.7C7.78 15.9 7.95 16.05 8.17 16.23C8.29 16.3 8.4 16.32 8.47 16.23C9.01 15.45 9.25 14.76 9.76 14.23C9.95 14.02 10.19 13.74 10.46 13.66C10.6 13.63 10.76 13.65 10.87 13.77C10.97 13.88 11.06 14.09 11.02 14.41C10.97 14.86 10.86 15 10.73 15.28C10.6 15.56 10.45 15.72 10.29 15.93C9.97 16.35 9.55 16.59 9.3 16.76C8.79 17.08 8.58 16.94 8.2 16.91C7.7 16.97 7.56 17.22 7.97 17.55C8.35 17.75 8.7 17.77 8.98 17.72C9.22 17.68 9.5 17.37 9.7 17.2C9.92 16.94 10.3 17.25 10.04 17.56C9.58 18.11 9.12 18.47 8.55 18.46C7.95 18.54 8.06 18.88 8.46 19.04C9.18 19.34 9.82 18.79 10.15 18.42C10.41 18.14 10.59 18.13 10.54 18.56C10.29 19.34 9.95 19.64 9.38 19.68C8.93 19.64 8.92 19.99 9.25 20.23C10.01 20.75 10.57 19.86 10.82 19.31C11 18.83 11.28 19.06 11.31 19.47C11.32 20 11.07 20.44 10.42 20.99C10.92 21.78 11.5 22.59 12 23.38C12.5 22.59 13.08 21.78 13.58 20.99C12.93 20.44 12.68 20 12.69 19.47C12.72 19.06 13 18.83 13.18 19.31C13.43 19.86 13.99 20.75 14.75 20.23C15.08 19.99 15.07 19.64 14.62 19.68C14.05 19.64 13.71 19.34 13.46 18.56C13.41 18.13 13.59 18.14 13.85 18.42C14.18 18.79 14.82 19.34 15.54 19.04C15.94 18.88 16.05 18.54 15.45 18.46C14.88 18.47 14.42 18.11 13.96 17.56C13.7 17.25 14.08 16.94 14.3 17.2C14.5 17.37 14.78 17.68 15.02 17.72C15.3 17.77 15.65 17.75 16.03 17.55C16.44 17.22 16.3 16.97 15.8 16.91C15.42 16.94 15.21 17.08 14.7 16.76C14.45 16.59 14.03 16.35 13.71 15.93C13.55 15.72 13.4 15.56 13.27 15.28C13.14 15 13.03 14.86 12.98 14.41C12.94 14.09 13.03 13.88 13.13 13.77C13.24 13.65 13.4 13.63 13.54 13.66C13.81 13.74 14.05 14.02 14.24 14.23C14.75 14.76 14.99 15.45 15.53 16.23C15.6 16.32 15.71 16.3 15.83 16.23C16.05 16.05 16.22 15.9 16.43 15.7C17.3 15.97 17.91 16.04 18.78 16.31C18.43 16.41 18.35 16.55 18 16.64C17.64 16.45 17.36 16.6 17.23 16.94C16.88 17.18 16.88 17.43 17.03 17.7C17.08 17.52 16.97 17.28 17.54 17.27C18.01 17.37 18.3 17.22 18.43 16.82C18.79 16.71 18.96 16.64 19.32 16.53C19.62 16.78 20.09 16.83 20.39 17.09C20.43 17.47 20.67 17.72 21.31 17.56C21.51 17.68 21.62 17.89 21.69 18.11C21.73 17.87 21.68 17.62 21.59 17.39C21.47 16.8 21.1 16.53 20.38 16.73C20.21 16.58 19.96 16.51 19.79 16.36C20.27 16.33 20.7 16.3 21.17 16.27C21.41 16.49 21.74 16.56 22.23 16.27C22.35 16.15 22.51 16.18 22.79 16.3C22.61 15.99 22.51 15.99 22.26 15.94C21.93 15.56 21.56 15.53 21.09 16.02C20.61 16.04 20.27 16.05 19.78 16.06C20.04 15.84 20.18 15.68 20.44 15.46C20.84 15.59 21.23 15.54 21.41 15.09C21.53 14.94 21.68 14.85 22.01 14.84C21.78 14.65 21.59 14.57 21.17 14.77C20.56 14.49 20.51 14.88 20.4 15.14C19.99 15.41 19.65 15.64 19.24 15.91C18.39 15.67 17.71 15.53 16.87 15.28C17.05 15.09 17.23 14.92 17.41 14.73C17.47 14.57 17.38 14.49 17.24 14.46C15.88 14.19 15.09 13.65 14.62 12.28C14.42 11.71 14.85 11.54 15 11.89C15.21 12.38 15.43 12.91 16.04 13.32C16.25 13.46 16.88 13.35 16.51 13C16.12 12.69 15.96 12.56 15.77 11.8C15.77 11.42 16.17 11.25 16.39 11.62C16.63 12.37 16.65 12.69 17.08 13.18C17.4 13.54 17.83 13.79 18.05 13.78C18.42 13.77 18.81 13.37 18.3 13.09C17.56 12.79 17.28 12.39 17.17 12.02C17.05 11.35 17.18 11.03 17.59 11.36C18.17 12 19.28 13.2 19.86 13.76C20.51 14.25 21.25 14.26 21.85 13.77C22.19 13.39 22.07 12.97 21.53 13.06C20.33 13.16 19.43 12.58 18.43 11C18.23 10.65 18.17 10.14 18.61 10.52C19.11 11.18 19.83 11.74 20.51 11.98C21.18 12.21 21.81 12.13 21.96 11.87C22.21 11.45 22.15 10.97 21.7 11.13C21.33 11.26 20.8 11.29 20.26 11.09C19.71 10.88 19.14 10.43 18.54 9.67C18.33 9.24 18.4 8.87 18.82 9.09C19.81 9.91 21.08 10.57 21.73 10.17C22.21 9.89 22.21 9.13 21.61 9.18C20.39 9.35 19.93 9.08 18.75 8.07C18.48 7.87 18.5 7.38 18.92 7.7C19.91 8.32 21.26 8.56 21.79 8.23C22.27 7.94 22.2 7.06 21.4 7.37C20.76 7.75 20.05 7.74 18.62 6.75C18.27 6.46 18.53 6.07 18.82 6.24C19.97 6.87 21.63 7.15 22.07 5.86C22.24 5.36 21.93 5.07 21.48 5.41C20.5 6.3 19.39 5.86 18.77 5.42C18.6 5.41 18.26 4.79 18.84 4.89C20.33 5.22 21.8 4.93 22.06 3.9C22.22 3.57 21.91 2.98 21.37 3.47C20.65 4.16 19.9 4.19 18.94 4.18C18.46 4.08 18.45 3.56 18.86 3.49C19.62 3.5 20.36 3.18 20.95 2.85C21.53 2.53 22.01 2.07 22.16 1.43C22.26 0.87 21.7 0.27 21.36 0.87C20.86 1.75 19.76 2.58 18.54 2.72C18.48 2.62 18.31 2.35 18.11 2.43C17.4 2.7 16.4 3.16 15.58 3.61C15.4 3.71 15.61 4.19 15.65 4.37C15.69 4.84 15.55 5.13 15.4 5.3C15.25 5.48 14.85 5.59 14.62 5.53C14.17 5.41 13.92 5.02 14 4.32C14.02 4.25 14.05 3.91 14.42 3.47C14.6 3.25 14.86 2.97 15.28 2.75C15.68 2.53 16.31 2.4 17.06 2.24C17.52 2.15 17.75 1.98 17.78 1.79C17.56 1.84 17.2 2.03 16.97 1.98C16.73 1.94 16.62 1.82 16.51 1.76C16.69 1.73 17 1.76 17.28 1.76C17.56 1.76 17.81 1.7 17.98 1.68C18.33 1.62 18.6 1.48 18.77 1.16C18.84 0.82 18.61 0.76 18.39 0.98C18.21 1.17 18.17 1.24 18.06 1.32C17.95 1.4 17.75 1.49 17.61 1.51C17.33 1.55 17.05 1.61 16.69 1.52C16.76 1.44 16.92 1.29 17.06 1.21C17.22 1.12 17.35 1.07 17.49 1.09C17.59 1.11 17.7 1.19 17.8 1.33C17.86 0.96 17.75 0.54 16.73 0.72C16.74 0.44 16.14 0.31 15.77 0.32C15.56 0.32 15.13 0.44 14.82 0.59C14.34 0.73 13.86 0.84 13.29 0.88C13.62 1.15 13.68 1.17 14.02 1.4C13.52 1.58 13.12 1.96 12.96 2.2C13.39 2.22 13.53 2.19 13.68 2.26C13.07 2.43 12.8 2.53 12.48 2.85C12.6 2.87 12.76 2.9 12.84 2.93C12.91 2.96 12.88 2.99 12.83 3.05C12.69 3.14 12.16 3.76 12 3.91ZM8.29 0.97C8.59 0.97 8.77 1.08 8.77 1.2C8.77 1.33 8.59 1.43 8.29 1.43C7.99 1.43 7.8 1.32 7.8 1.19C7.8 1.07 7.99 0.97 8.29 0.97ZM15.71 0.97C15.41 0.97 15.23 1.08 15.23 1.2C15.23 1.33 15.41 1.43 15.71 1.43C16.01 1.43 16.2 1.32 16.2 1.19C16.2 1.07 16.01 0.97 15.71 0.97Z';
	const cross = () =>
		`<svg class="fx-cross" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${CROSS}"/></svg>`;

	/* Scroll work, at most once per frame */
	function onScroll(job) {
		let queued = 0;
		const queue = () => {
			queued = queued || requestAnimationFrame(() => { queued = 0; job(); });
		};
		addEventListener('scroll', queue, { passive: true });
		new ResizeObserver(queue).observe(document.documentElement);
		addEventListener('resize', queue);
		job();
	}

	/* Tween: a new one on the same element replaces the old */
	const tweens = new WeakMap();
	function tween(el, ms, step) {
		let frame, start;
		const stop = () => { cancelAnimationFrame(frame); clearTimeout(guard); };
		const finish = () => { stop(); step(1); };
		// Frames stall in hidden tabs; the timer still delivers the final state.
		const guard = setTimeout(finish, ms + 400);
		if (tweens.has(el)) tweens.get(el)();
		tweens.set(el, stop);
		if (calm.matches) return finish();
		frame = requestAnimationFrame(function tick(now) {
			start = start || now;
			if (now - start >= ms) return finish();
			frame = requestAnimationFrame(tick);
			step((now - start) / ms);
		});
	}

	/* Marquee */
	const marquees = new WeakMap();
	function marquee(el) {
		if (marquees.has(el)) return marquees.get(el);
		const speed = +el.dataset.speed || 60; // px per second, negative runs to the right
		const track = make('span', 'fx-mq-track');
		const group = make('span', 'fx-mq-group');
		group.append(...el.childNodes);
		track.append(group);
		el.append(track);
		el.classList.add('fx-marquee');
		let width = 0, count = 0, anim = null, seen = true, paused = false;

		// One endless compositor animation. The distance is a percentage of the track,
		// so a width change (font loaded, phone turned) never moves the text to another phase.
		function measure() {
			const w = group.getBoundingClientRect().width;
			if (!w) return;
			const need = Math.max(count, Math.min(40, Math.ceil(el.clientWidth / w) + 1));
			if (need === count && Math.abs(w - width) < .5) return;
			while (track.children.length < need) {
				const copy = group.cloneNode(true);
				attr(copy, { 'aria-hidden': true });
				copy.inert = true;
				track.append(copy);
			}
			width = w;
			count = need;
			const frames = [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${-100 / count}%,0,0)` }];
			const duration = width / Math.abs(speed) * 1000;
			if (!anim) {
				anim = track.animate(frames, { duration, iterations: Infinity, easing: 'linear', direction: speed < 0 ? 'reverse' : 'normal' });
			} else {
				const phase = anim.effect.getComputedTiming().progress || 0;
				anim.effect.setKeyframes(frames);
				anim.effect.updateTiming({ duration });
				anim.currentTime = (speed < 0 ? 1 - phase : phase) * duration;
			}
			sync();
		}
		function sync() {
			if (!anim) return;
			if (seen && !paused && !calm.matches) anim.play(); else anim.pause();
		}
		const sizes = new ResizeObserver(measure);
		sizes.observe(el);
		sizes.observe(group);
		new IntersectionObserver((e) => { seen = e.pop().isIntersecting; sync(); }).observe(el);
		calm.addEventListener('change', sync);
		measure();
		const control = { pause() { paused = true; sync(); }, play() { paused = false; sync(); } };
		marquees.set(el, control);
		return control;
	}

	/* Split-flap */
	const reels = [[48, 10], [65, 26], [97, 26]]; // 0-9, A-Z, a-z
	const boards = new WeakMap();

	// A cell passes two neighbours on the same reel before it lands on its target.
	function route(from, to) {
		const code = to.codePointAt(0);
		const reel = reels.find(([first, n]) => code >= first && code < first + n);
		if (!reel || from === to) return [from, to];
		const back = (k) => String.fromCodePoint(reel[0] + (code - reel[0] - k + reel[1]) % reel[1]);
		return [from, back(2), back(1), to];
	}
	// Halves in order: next glyph top, current glyph bottom, falling front, landing back.
	function paint(cell, cur, next, f) {
		[next, cur, cur, next].forEach((ch, i) => { cell.children[i].firstChild.textContent = ch; });
		const [, , front, back] = cell.children;
		front.style.opacity = +(f < .5);
		back.style.opacity = +(f >= .5 && f < 1);
		front.style.transform = `perspective(5em) rotateX(${-180 * Math.min(f, .5)}deg)`;
		back.style.transform = `perspective(5em) rotateX(${180 - 180 * Math.max(f, .5)}deg)`;
		cell.dataset.now = f < .5 ? cur : next;
	}
	function flap(el, text) {
		text = String(text);
		const chars = Array.from(text);
		const atEnd = el.dataset.align === 'end';
		let cells = boards.get(el);
		const old = cells ? cells.map((c) => c.dataset.now) : Array.from(el.textContent.trim());
		// The board never loses cells, so it only widens when a longer text arrives.
		const size = Math.max(chars.length, old.length, +el.dataset.cells || 0);
		const fit = (list) => {
			const blanks = Array(size - list.length).fill(' ');
			return atEnd ? blanks.concat(list) : list.concat(blanks);
		};
		if (!cells || cells.length < size) {
			cells = fit(old).map((ch) => {
				const cell = make('span', 'fx-cell');
				cell.innerHTML = '<i><b></b></i>'.repeat(4);
				attr(cell, { 'aria-hidden': true });
				paint(cell, ch, ch, 1);
				return cell;
			});
			el.replaceChildren(...cells);
			el.classList.add('fx-flap');
			boards.set(el, cells);
		}
		if (/^(SPAN|DIV|P|B|STRONG)$/.test(el.tagName)) attr(el, { role: 'img' });
		attr(el, { 'aria-label': text });

		const paths = fit(chars).map((to, i) => route(cells[i].dataset.now, to));
		const stagger = Math.min(28, 200 / size);
		tween(el, 600, (p) => paths.forEach((path, i) => {
			const at = Math.max(0, (p * 600 - i * stagger) / 130);
			const k = Math.floor(at);
			const to = path[path.length - 1];
			if (p < 1 && k < path.length - 1 && path[0] !== to) paint(cells[i], path[k], path[k + 1], at - k);
			else paint(cells[i], to, to, 1);
		}));
	}

	/* Number tween */
	const counted = new WeakMap();
	function count(el, to, fmt = (n) => nl.format(n)) {
		const from = counted.has(el) ? counted.get(el) : +el.dataset.from || 0;
		const before = el.textContent;
		// Hold the final width while counting, in em so it survives a font-size change.
		el.classList.add('fx-num');
		el.style.minWidth = '';
		el.textContent = fmt(to);
		el.style.minWidth = el.getBoundingClientRect().width / parseFloat(getComputedStyle(el).fontSize) + 'em';
		el.textContent = before;
		tween(el, 700, (p) => {
			const value = p === 1 ? to : from + (to - from) * (1 - (1 - p) ** 4);
			counted.set(el, value);
			el.textContent = fmt(value);
			if (p === 1) el.style.minWidth = '';
		});
	}

	/* Lightbox */
	let box;
	function buildBox() {
		const button = (name, path) => `<button type="button" class="btn ghost" data-do="${name}">` +
			`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;
		const dialog = make('dialog', 'fx-box');
		dialog.innerHTML = `<div class="fx-bar"><span></span>${button('close', 'M5 5l14 14M19 5L5 19')}</div>
			<div class="fx-track"></div>
			<div class="fx-foot"><div aria-live="polite"><p></p><p class="credit"></p></div>
			<div class="fx-nav">${button('prev', 'M15 4l-8 8 8 8')}${button('next', 'M9 4l8 8-8 8')}</div></div>`;
		document.body.append(dialog);
		const [counter, track, caption, credit, close, prev, next] =
			['span', '.fx-track', 'p', '.credit', '[data-do=close]', '[data-do=prev]', '[data-do=next]']
				.map((s) => dialog.querySelector(s));
		let photos = [], index = 0, aim = null, width = 0;

		function show(i) {
			index = i;
			const p = photos[i];
			[i, i + 1, i - 1].forEach((n) => {
				const img = track.children[n] && track.children[n].firstChild;
				if (img && !img.src) img.src = photos[n].file;
			});
			counter.textContent = `${i + 1} / ${photos.length}`;
			caption.textContent = p.caption || p.alt || '';
			credit.textContent = [p.author && `${labels.photo}: ${p.author}`, p.license].filter(Boolean).join(', ');
			if (p.source) {
				const link = /^https?:/i.test(p.source);
				const a = make(link ? 'a' : 'span', '');
				a.textContent = link ? labels.source : ` (${p.source})`;
				if (link) Object.assign(a, { href: p.source, target: '_blank', rel: 'noopener noreferrer' });
				credit.append(a);
			}
			attr(prev, { 'aria-disabled': i === 0 });
			attr(next, { 'aria-disabled': i === photos.length - 1 });
		}
		function go(i, jump) {
			i = clamp(i, 0, photos.length - 1);
			if (i === index && !jump) return;
			show(i);
			aim = i;
			track.scrollTo({ left: i * width, behavior: jump || calm.matches ? 'instant' : 'smooth' });
		}
		track.addEventListener('scroll', () => {
			if (!dialog.open || track.clientWidth !== width) return; // caused by a resize
			const at = track.scrollLeft / width;
			if (aim === null) {
				const i = clamp(Math.round(at), 0, photos.length - 1);
				if (i !== index) show(i);
			} else if (Math.abs(at - aim) < .02) aim = null; // our own scroll has arrived
		});
		['pointerdown', 'wheel'].forEach((type) =>
			track.addEventListener(type, () => { aim = null; }, { passive: true }));
		new ResizeObserver(() => {
			width = track.clientWidth;
			track.scrollTo({ left: index * width, behavior: 'instant' });
		}).observe(track);
		dialog.addEventListener('click', (e) => {
			const button = e.target.closest('button');
			if (button === prev) go(index - 1);
			else if (button === next) go(index + 1);
			else if (button || e.target.className === 'fx-slide') dialog.close();
		});
		dialog.addEventListener('keydown', (e) => {
			const to = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: photos.length - 1 }[e.key];
			if (to === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault();
			go(to);
		});
		const root = document.documentElement;
		dialog.addEventListener('close', () => root.classList.remove('fx-lock'));

		return {
			go: (i) => go(i),
			close: () => dialog.close(),
			open(list, start) {
				photos = list;
				[[dialog, 'gallery'], [close, 'close'], [prev, 'prev'], [next, 'next']]
					.forEach(([el, name]) => attr(el, { 'aria-label': labels[name] }));
				track.replaceChildren(...list.map((p) => {
					const slide = make('div', 'fx-slide');
					slide.append(Object.assign(new Image(), { alt: p.alt || '' }));
					return slide;
				}));
				if (root.scrollHeight > innerHeight) root.classList.add('fx-lock');
				if (!dialog.open) dialog.showModal();
				width = track.clientWidth;
				go(start, true);
			},
		};
	}
	function gallery(photos, startIndex = 0) {
		if (!photos || !photos.length) return;
		box = box || buildBox();
		box.open(photos, startIndex);
		return box;
	}

	/* Tilt */
	function tilt(el) {
		if (el.classList.contains('fx-tilt')) return;
		el.classList.add('fx-tilt');
		const img = el.querySelector('img');
		const set = (a, b) => { el.style.transform = a; if (img) img.style.transform = b; };
		let rect = null, frame = 0;
		el.addEventListener('pointerenter', (e) => {
			if (mouse.matches && !calm.matches && e.pointerType !== 'touch') rect = el.getBoundingClientRect();
		});
		el.addEventListener('pointermove', (e) => {
			if (!rect) return;
			const x = clamp((e.clientX - rect.left) / rect.width, 0, 1) - .5;
			const y = clamp((e.clientY - rect.top) / rect.height, 0, 1) - .5;
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => set(
				`perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`,
				`scale(1.07) translate(${-x * 5}%,${-y * 5}%)`));
		});
		el.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); rect = null; set('', ''); });
	}

	/* Scroll parallax */
	// Scaling by 1 + factor gives exactly the room the travel needs, so edges never show.
	function parallax(el, factor = .15) {
		onScroll(() => {
			const r = el.parentElement.getBoundingClientRect();
			if (r.bottom < 0 || r.top > innerHeight) return;
			const p = clamp((r.top + r.height / 2 - innerHeight / 2) / ((innerHeight + r.height) / 2), -1, 1);
			el.style.transform = calm.matches ? '' :
				`translate3d(0,${-p * factor * r.height / 2}px,0) scale(${1 + factor})`;
		});
	}

	/* Scroll progress */
	function progress(el) {
		el.classList.add('fx-progress');
		onScroll(() => {
			const room = document.documentElement.scrollHeight - innerHeight;
			el.style.transform = `scaleX(${room > 0 ? clamp(scrollY / room, 0, 1) : 0})`;
		});
	}

	/* Elevation profile */
	const profiles = new WeakMap();
	let uid = 0;
	function elevation(svg, points) {
		if (profiles.has(svg)) profiles.get(svg)();
		points = points.slice().sort((a, b) => a.d - b.d);
		const id = `fx-elev-${++uid}`;
		const end = points.length - 1;
		const first = points[0].d;
		const span = points[end].d - first || 1;
		const top = Math.max(1, ...points.map((p) => p.h));
		const left = 46, right = 10, head = 32, foot = 26;
		let active = points.findIndex((p) => p.h === top); // the highest point is the resting readout
		let W = 0, H = 0, X, Y, drawn = false;

		function select(i, announce) {
			active = clamp(i, 0, end);
			const p = points[active];
			const facts = `km ${nl.format(p.d)}, ${nl.format(p.h)} m`;
			attr(svg, { 'aria-valuenow': active, 'aria-valuetext': p.label ? `${p.label}, ${facts}` : facts });
			if (W) {
				const x = X(p.d), y = Y(p.h);
				const [guide, mark, read] = ['.guide', '.mark', '.read'].map((s) => svg.querySelector(s));
				attr(guide, { d: `M${x} ${head - 8}V${H - foot}` });
				attr(mark, { transform: `translate(${x - 9} ${y - 9}) scale(.75)` });
				read.firstChild.textContent = p.label ? `${p.label}  ` : '';
				read.lastChild.textContent = facts;
				const half = read.getComputedTextLength() / 2;
				read.setAttribute('x', clamp(x, half, Math.max(half, W - half)));
			}
			// Lets the page follow along, e.g. to highlight the same stop on a map.
			if (announce) svg.dispatchEvent(new CustomEvent('fx:elevation', { detail: p, bubbles: true }));
		}

		function draw() {
			const r = svg.getBoundingClientRect();
			if (!r.width || !r.height || (r.width === W && r.height === H)) return;
			W = r.width;
			H = r.height;
			const base = H - foot;
			X = (d) => left + (d - first) / span * (W - left - right);
			Y = (h) => base - h / top * (base - head);
			const line = 'M' + points.map((p) => `${X(p.d).toFixed(1)} ${Y(p.h).toFixed(1)}`).join('L');
			const gap = top > 2000 ? 1000 : top > 800 ? 500 : 100;
			let rules = '';
			for (let h = 0; h <= top; h += gap) {
				rules += `<path class="rule" d="M${left} ${Y(h)}H${W - right}"/>` +
					`<text class="dim" x="${left - 8}" y="${Y(h) + 4}" text-anchor="end">${nl.format(h)}</text>`;
			}
			svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
			svg.innerHTML = `<linearGradient id="${id}" x2="0" y2="1"><stop stop-opacity=".5"/><stop offset="1" stop-opacity=".06"/></linearGradient>
				${rules}<path class="area" fill="url(#${id})" d="${line}V${base}H${left}Z"/><path class="ridge" d="${line}"/>
				<path class="guide"/><path class="mark" d="${CROSS}"/><text class="read" y="14" text-anchor="middle"><tspan></tspan><tspan class="dim"></tspan></text>`;

			// Place names under the baseline: both ends first, then whatever still fits.
			const named = points.filter((p) => p.label);
			const taken = [];
			new Set([named[0], named[named.length - 1], ...named]).forEach((p) => {
				if (!p) return;
				const t = svg.querySelector('.dim').cloneNode();
				t.textContent = p.label;
				svg.append(t);
				const half = t.getComputedTextLength() / 2;
				const x = clamp(X(p.d), half, Math.max(half, W - half));
				if (taken.some(([at, h]) => Math.abs(x - at) < half + h + 12)) return t.remove();
				attr(t, { x: x + half, y: H - 7 });
				taken.push([x, half]);
			});
			select(active);

			if (!drawn && !calm.matches) {
				const ridge = svg.querySelector('.ridge');
				const n = ridge.getTotalLength();
				const runs = [
					ridge.animate({ strokeDasharray: [n, n], strokeDashoffset: [n, 0] }, { duration: 900, easing: 'ease-in-out' }),
					svg.querySelector('.area').animate({ opacity: [0, 1] }, 900),
				];
				setTimeout(() => runs.forEach((a) => a.cancel()), 1200); // never stays half drawn
			}
			drawn = true;
		}

		function point(e) {
			const d = first + (e.clientX - svg.getBoundingClientRect().left - left) / (W - left - right) * span;
			const off = (p) => Math.abs(p.d - d);
			const best = points.reduce((b, p, i) => (off(p) < off(points[b]) ? i : b), 0);
			if (best !== active) select(best, true);
		}
		const stop = new AbortController();
		const on = (type, fn) => svg.addEventListener(type, fn, { signal: stop.signal });
		on('pointermove', point);
		on('pointerdown', point);
		on('keydown', (e) => {
			const to = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: end }[e.key];
			if (to === undefined) return;
			e.preventDefault();
			select(to, true);
		});

		svg.classList.add('fx-elev');
		attr(svg, { tabindex: 0, role: 'slider', 'aria-label': labels.elevation, 'aria-valuemin': 0, 'aria-valuemax': end });
		const sizes = new ResizeObserver(draw);
		sizes.observe(svg);
		draw();
		profiles.set(svg, () => { stop.abort(); sizes.disconnect(); });
	}

	window.FX = { labels, cross, marquee, flap, count, gallery, tilt, parallax, progress, elevation };
})();

/* Een foto die door een haperende verbinding niet laadt, nog twee keer proberen. */
document.addEventListener('error', (e) => {
	const i = e.target;
	if (i.tagName !== 'IMG' || (i.tries = (i.tries || 0) + 1) > 2) return;
	const src = i.src.replace(/[?&]r=\d+$/, '');
	setTimeout(() => { i.removeAttribute('srcset'); i.src = `${src}?r=${i.tries}`; }, 1200 * i.tries);
}, true);
