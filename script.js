(function () {
  'use strict';

  // ----- 스크롤 시 현재 섹션에 맞는 네비 링크 하이라이트 -----
  var sections = document.querySelectorAll('.hero, .section');
  var navLinks = document.querySelectorAll('.side-nav-link');

  function updateActiveLink() {
    var scrollY = window.scrollY + 150;
    var current = '';

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (id && scrollY >= top && scrollY < top + height) {
        current = id;
      }
    });

    if (!current && window.scrollY < 100) current = 'about';

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      var linkId = href && href.startsWith('#') ? href.slice(1) : '';
      link.classList.toggle('active', linkId === current);
    });
  }

  window.addEventListener('scroll', function () {
    requestAnimationFrame(updateActiveLink);
  });
  updateActiveLink();

  // ----- 스크롤 시 요소 페이드인 -----
  var animatedSelectors = '.exp-item, .strength-item, .weakness-note, .philosophy-quote, .philosophy-desc, .vision-content p';
  var animatedElements = document.querySelectorAll(animatedSelectors);

  function isInViewport(el) {
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight - 80;
  }

  function addVisibleClass() {
    animatedElements.forEach(function (el) {
      if (isInViewport(el)) el.classList.add('visible');
    });
  }

  document.addEventListener('scroll', addVisibleClass);
  window.addEventListener('load', addVisibleClass);
  addVisibleClass();
})();
