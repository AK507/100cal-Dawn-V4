/* 100CAL FAQ accordion */
(function () {
  'use strict';
  document.querySelectorAll('.cal-faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var answer = btn.nextElementSibling;
      var chevron = btn.querySelector('.cal-faq-chevron');
      var open = answer.style.display === 'block';
      answer.style.display = open ? 'none' : 'block';
      if (chevron) chevron.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });
})();
