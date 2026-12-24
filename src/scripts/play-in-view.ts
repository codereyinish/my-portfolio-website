// Plays a project demo each time it is scrolled into view.
const seen = new IntersectionObserver(
	(entries) => entries.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting)),
	{ threshold: 0.5 },
);
document.querySelectorAll('.plays-in-view').forEach((el) => seen.observe(el));
