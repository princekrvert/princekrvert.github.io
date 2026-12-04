// Persistent theme switcher + project filter + UPI copy
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var saved = localStorage.getItem('pk_portfolio_theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }
  function updateLabel() {
    var curr = root.getAttribute('data-theme') || 'dark';
    if (btn) btn.textContent = curr === 'dark' ? '◐ Light' : '◐ Dark';
  }
  updateLabel();
  if (btn) {
    btn.addEventListener('click', function () {
      var curr = root.getAttribute('data-theme') || 'dark';
      var next = curr === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('pk_portfolio_theme', next);
      updateLabel();
    });
  }

  // Filter projects by language and search query
  var activeLang = 'All';
  var searchInput = document.getElementById('project-search');
  var tabs = document.querySelectorAll('.lang-tab');
  var cards = document.querySelectorAll('.proj-card');

  function applyFilter() {
    var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    cards.forEach(function (card) {
      var lang = card.getAttribute('data-lang');
      var text = card.getAttribute('data-search') || '';
      var matchLang = activeLang === 'All' || lang === activeLang;
      var matchQ = !q || text.indexOf(q) !== -1;
      card.style.display = matchLang && matchQ ? '' : 'none';
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      activeLang = tab.getAttribute('data-lang') || 'All';
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  // Copy UPI ID
  var copyBtn = document.getElementById('copy-upi');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText('princekrvert@abfspay');
      copyBtn.textContent = 'Copied ✓';
      setTimeout(function () { copyBtn.textContent = 'Copy UPI'; }, 2000);
    });
  }
})();
