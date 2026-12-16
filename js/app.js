(function () {
	const header = document.getElementById('ui-mod-header');
	const footer = document.getElementById('ui-mod-footer');
	if (header) {
		header.style.display = 'contents';
	}
	if (footer) {
		footer.style.display = 'contents';
	}
	var root = document.documentElement;
	/*var items = document.querySelectorAll('[data-theme-value]');*/
	var mq = matchMedia('(prefers-color-scheme: dark)');

	function apply(pref) {
		var dark = pref === 'dark' || (pref === 'system' && mq.matches);
		root.setAttribute('data-theme-pref', pref);
		root.style.colorScheme = dark ? 'dark' : 'light';
		document.querySelectorAll('[data-theme-value]').forEach(function (el) {
			var on = el.dataset.themeValue === pref;
			el.classList.toggle('active', on);
			if (on) el.setAttribute('aria-current', 'true');
			else el.removeAttribute('aria-current');
		});
	}

	/*items.forEach(function (el) {
		el.addEventListener('click', function () {
			var pref = el.dataset.themeValue;
			try { localStorage.setItem('theme', pref); } catch (err) {}
			apply(pref);
		});
	});*/
	document.addEventListener('click', function (e) {
		var btn = e.target.closest('[data-theme-value]');
		if (!btn) return;
		var pref = btn.dataset.themeValue;
		try { localStorage.setItem('theme', pref); } catch (err) {}
		apply(pref);
	});

	mq.addEventListener('change', function () {
		if (root.getAttribute('data-theme-pref') === 'system') apply('system');
	});

	addEventListener('storage', function (e) {
		if (e.key === 'theme') apply(e.newValue || 'system');
	});

	addEventListener('pageshow', function (e) {
		if (!e.persisted) return;
		var p = 'system';
		try { p = localStorage.getItem('theme') || 'system'; } catch (err) {}
		apply(p);
	});

	apply(root.getAttribute('data-theme-pref') || 'system');

	addEventListener('load', function () {
		requestAnimationFrame(function () {
			requestAnimationFrame(function () { root.classList.add('ready'); });
		});
	});
})();