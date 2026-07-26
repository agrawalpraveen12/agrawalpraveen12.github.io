/* ============================================================
   AI Effects — neural particle field, scroll animations
   ============================================================ */
(function () {
	'use strict';

	var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* ---------- 1. Neural particle network in hero ---------- */
	function initNeuralCanvas() {
		var hero = document.querySelector('.hero');
		if (!hero || reducedMotion) return;

		var canvas = document.createElement('canvas');
		canvas.id = 'neural-canvas';
		hero.insertBefore(canvas, hero.firstChild);
		var ctx = canvas.getContext('2d');

		var particles = [];
		var COUNT = window.innerWidth < 768 ? 35 : 70;
		var LINK_DIST = 130;
		var mouse = { x: null, y: null };

		function resize() {
			canvas.width = hero.offsetWidth;
			canvas.height = hero.offsetHeight;
		}
		resize();
		window.addEventListener('resize', resize);

		hero.addEventListener('mousemove', function (e) {
			var r = canvas.getBoundingClientRect();
			mouse.x = e.clientX - r.left;
			mouse.y = e.clientY - r.top;
		});
		hero.addEventListener('mouseleave', function () {
			mouse.x = null; mouse.y = null;
		});

		for (var i = 0; i < COUNT; i++) {
			particles.push({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				vx: (Math.random() - 0.5) * 0.45,
				vy: (Math.random() - 0.5) * 0.45,
				r: Math.random() * 1.8 + 0.8
			});
		}

		function step() {
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			for (var i = 0; i < particles.length; i++) {
				var p = particles[i];
				p.x += p.vx;
				p.y += p.vy;
				if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
				if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
				ctx.fillStyle = 'rgba(255,189,57,0.55)';
				ctx.fill();
			}

			for (var a = 0; a < particles.length; a++) {
				for (var b = a + 1; b < particles.length; b++) {
					var dx = particles[a].x - particles[b].x;
					var dy = particles[a].y - particles[b].y;
					var d = Math.sqrt(dx * dx + dy * dy);
					if (d < LINK_DIST) {
						var alpha = (1 - d / LINK_DIST) * 0.32;
						ctx.beginPath();
						ctx.moveTo(particles[a].x, particles[a].y);
						ctx.lineTo(particles[b].x, particles[b].y);
						ctx.strokeStyle = 'rgba(148,163,184,' + alpha + ')';
						ctx.lineWidth = 0.7;
						ctx.stroke();
					}
				}
				// link to mouse — "attention" effect
				if (mouse.x !== null) {
					var mdx = particles[a].x - mouse.x;
					var mdy = particles[a].y - mouse.y;
					var md = Math.sqrt(mdx * mdx + mdy * mdy);
					if (md < LINK_DIST * 1.3) {
						var mAlpha = (1 - md / (LINK_DIST * 1.3)) * 0.5;
						ctx.beginPath();
						ctx.moveTo(particles[a].x, particles[a].y);
						ctx.lineTo(mouse.x, mouse.y);
						ctx.strokeStyle = 'rgba(255,189,57,' + mAlpha + ')';
						ctx.lineWidth = 0.8;
						ctx.stroke();
					}
				}
			}
			requestAnimationFrame(step);
		}
		step();
	}

	/* ---------- 2. Ambient glow orbs ---------- */
	function initOrbs() {
		if (reducedMotion) return;
		var orb1 = document.createElement('div');
		orb1.className = 'ai-orb ai-orb-1';
		var orb2 = document.createElement('div');
		orb2.className = 'ai-orb ai-orb-2';
		document.body.appendChild(orb1);
		document.body.appendChild(orb2);
	}

	/* ---------- 3. Skill bars animate on scroll ---------- */
	function initSkillBars() {
		var bars = document.querySelectorAll('.progress-bar');
		if (!bars.length) return;

		bars.forEach(function (bar) {
			var target = bar.getAttribute('aria-valuenow') || '0';
			bar.dataset.targetWidth = target + '%';
			bar.style.width = '0%';
		});

		var obs = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.style.width = entry.target.dataset.targetWidth;
					obs.unobserve(entry.target);
				}
			});
		}, { threshold: 0.35 });

		bars.forEach(function (bar) { obs.observe(bar); });
	}

	/* ---------- 4. Scroll reveal for cards ---------- */
	function initReveal() {
		var targets = document.querySelectorAll('.resume-wrap, .blog-entry, .heading-section');
		if (!targets.length) return;

		targets.forEach(function (el, i) {
			el.classList.add('ai-reveal');
			el.style.transitionDelay = (i % 3) * 0.12 + 's';
		});

		var obs = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('ai-revealed');
					obs.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

		targets.forEach(function (el) { obs.observe(el); });
	}

	/* ---------- 5. Navbar glow on scroll ---------- */
	function initNavGlow() {
		var nav = document.getElementById('ftco-navbar');
		if (!nav) return;
		window.addEventListener('scroll', function () {
			if (window.scrollY > 60) nav.classList.add('nav-glow');
			else nav.classList.remove('nav-glow');
		});
	}

	document.addEventListener('DOMContentLoaded', function () {
		initNeuralCanvas();
		initOrbs();
		initSkillBars();
		initReveal();
		initNavGlow();
	});
})();
