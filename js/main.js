/* Portfolio Hosni Manoubi — scripts communs (sans dépendance) */
(function () {
    'use strict';

    /* ---------- Menu mobile ---------- */
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('main-nav');
    if (burger && nav) {
        var closeMenu = function () {
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Ouvrir le menu');
            nav.classList.remove('is-open');
        };
        burger.addEventListener('click', function () {
            var open = burger.getAttribute('aria-expanded') === 'true';
            burger.setAttribute('aria-expanded', open ? 'false' : 'true');
            burger.setAttribute('aria-label', open ? 'Ouvrir le menu' : 'Fermer le menu');
            nav.classList.toggle('is-open', !open);
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) closeMenu();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeMenu();
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 900) closeMenu();
        });
    }

    /* ---------- Année du pied de page ---------- */
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- Bouton retour en haut ---------- */
    var toTop = document.querySelector('.to-top');
    if (toTop) {
        var onScroll = function () {
            toTop.classList.toggle('is-visible', window.scrollY > 600);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        toTop.addEventListener('click', function () {
            window.scrollTo({ top: 0 });
        });
    }

    /* ---------- Apparition au défilement ---------- */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Filtres de la page Projets ---------- */
    var filterBar = document.querySelector('.filters');
    if (filterBar) {
        var buttons = filterBar.querySelectorAll('.filter-btn');
        var cards = document.querySelectorAll('.cardProjets');
        var counter = filterBar.querySelector('.filter-count');
        var noResult = document.querySelector('.no-result');

        var apply = function (tag) {
            var shown = 0;
            cards.forEach(function (card) {
                var tags = (card.getAttribute('data-tags') || '').split(' ');
                var ok = tag === 'all' || tags.indexOf(tag) !== -1;
                card.hidden = !ok;
                if (ok) {
                    shown++;
                    card.classList.add('is-visible');
                }
            });
            document.querySelectorAll('.group').forEach(function (g) {
                g.classList.toggle('is-empty', !g.querySelector('.cardProjets:not([hidden])'));
            });
            document.querySelectorAll('.part').forEach(function (p) {
                p.classList.toggle('is-empty', !p.querySelector('.cardProjets:not([hidden])'));
            });
            if (counter) counter.textContent = shown + ' projet' + (shown > 1 ? 's' : '');
            if (noResult) noResult.classList.toggle('is-visible', shown === 0);
        };

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
                btn.setAttribute('aria-pressed', 'true');
                apply(btn.getAttribute('data-filter'));
                var first = document.querySelector('.cardProjets:not([hidden])');
                var anchor = document.getElementById('liste-projets');
                if (anchor && first && anchor.getBoundingClientRect().top < 0) {
                    anchor.scrollIntoView();
                }
            });
        });
        apply('all');
    }
})();
