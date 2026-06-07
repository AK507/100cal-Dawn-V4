/* 100CAL NAV — mega menu + mobile drawer + scroll shadow */
(function () {
  'use strict';

  /* ── Mega menu ── */
  var shopItem = document.getElementById('cal-shop-item');
  var mmOverlay = document.getElementById('cal-mm-overlay');

  function openMenu() {
    if (!shopItem) return;
    shopItem.classList.add('open');
    if (mmOverlay) mmOverlay.classList.add('visible');
    var trigger = shopItem.querySelector('.cal-shop-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!shopItem) return;
    shopItem.classList.remove('open');
    if (mmOverlay) mmOverlay.classList.remove('visible');
    var trigger = shopItem.querySelector('.cal-shop-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    shopItem && shopItem.classList.contains('open') ? closeMenu() : openMenu();
  }

  if (shopItem) {
    shopItem.addEventListener('mouseenter', function () {
      if (window.innerWidth > 767) openMenu();
    });
    shopItem.addEventListener('mouseleave', function () {
      setTimeout(function () {
        if (!shopItem.matches(':hover')) closeMenu();
      }, 120);
    });
    var trigger = shopItem.querySelector('.cal-shop-trigger');
    if (trigger) trigger.addEventListener('click', toggleMenu);
  }

  if (mmOverlay) mmOverlay.addEventListener('click', closeMenu);

  /* ── Mobile drawer ── */
  var mobDrawer = document.getElementById('cal-mob-drawer');
  var mobOverlay = document.getElementById('cal-mob-overlay');
  var mobHam = document.getElementById('cal-mob-ham');

  function openMobMenu() {
    if (mobDrawer) mobDrawer.classList.add('open');
    if (mobOverlay) mobOverlay.classList.add('visible');
    if (mobHam) mobHam.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobMenu() {
    if (mobDrawer) mobDrawer.classList.remove('open');
    if (mobOverlay) mobOverlay.classList.remove('visible');
    if (mobHam) mobHam.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobHam) mobHam.addEventListener('click', function () {
    mobDrawer && mobDrawer.classList.contains('open') ? closeMobMenu() : openMobMenu();
  });
  if (mobOverlay) mobOverlay.addEventListener('click', closeMobMenu);

  document.addEventListener('click', function (e) {
    var mobClose = document.getElementById('cal-mob-close');
    if (mobClose && mobClose.contains(e.target)) closeMobMenu();
  });

  /* Close drawers on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenu(); closeMobMenu(); }
  });

  /* Close mega-menu when clicking outside */
  document.addEventListener('click', function (e) {
    if (shopItem && !shopItem.contains(e.target)) closeMenu();
  });

  /* ── Nav scroll shadow ── */
  var navEl = document.getElementById('cal-nav');
  if (navEl) {
    window.addEventListener('scroll', function () {
      navEl.style.boxShadow = window.scrollY > 10 ? '0 2px 24px rgba(0,0,0,0.12)' : 'none';
    }, { passive: true });
  }

  /* Expose close helpers for inline onclick in Liquid */
  window.calCloseMenu = closeMenu;
  window.calCloseMobMenu = closeMobMenu;
})();
