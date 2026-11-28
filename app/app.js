// DealHound — renders deals.json, with search, filters and sorting.
// All state also reads from the URL (?q=, ?category=, ?store=, ?discount=, ?sort=)
// so a filtered view can be linked and screenshotted directly.
(function () {
  'use strict';

  var CHECKED = '28 Nov 2026, 09:15 WIB';
  var grid = document.getElementById('deal-grid');
  var resultLine = document.getElementById('result-line');
  var emptyState = document.getElementById('empty-state');
  var searchInput = document.getElementById('search');
  var storeFilter = document.getElementById('store-filter');
  var discountFilter = document.getElementById('discount-filter');
  var sortOrder = document.getElementById('sort-order');
  var pills = document.querySelectorAll('#category-pills .pill');

  var allDeals = [];
  var state = { q: '', category: 'All', store: 'All', discount: 0, sort: 'discount' };

  function money(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function pctOff(deal) {
    return Math.round((1 - deal.sale / deal.usual) * 100);
  }

  function verdictOf(pct) {
    if (pct >= 30) return { label: 'REAL DEAL', cls: 'real' };
    if (pct >= 15) return { label: 'GOOD DEAL', cls: 'good' };
    return { label: 'WEAK', cls: 'weak' };
  }

  function readParams() {
    var p = new URLSearchParams(window.location.search);
    state.q = p.get('q') || '';
    state.category = p.get('category') || 'All';
    state.store = p.get('store') || 'All';
    state.discount = parseInt(p.get('discount') || '0', 10) || 0;
    state.sort = p.get('sort') || 'discount';
    searchInput.value = state.q;
    storeFilter.value = state.store;
    discountFilter.value = String(state.discount);
    sortOrder.value = state.sort;
    pills.forEach(function (pill) {
      pill.classList.toggle('active', pill.dataset.category === state.category);
    });
  }

  function writeParams() {
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.category !== 'All') p.set('category', state.category);
    if (state.store !== 'All') p.set('store', state.store);
    if (state.discount) p.set('discount', String(state.discount));
    if (state.sort !== 'discount') p.set('sort', state.sort);
    var qs = p.toString();
    history.replaceState(null, '', qs ? '?' + qs : window.location.pathname);
  }

  function filteredDeals() {
    var q = state.q.trim().toLowerCase();
    var list = allDeals.filter(function (d) {
      if (state.category !== 'All' && d.category !== state.category) return false;
      if (state.store !== 'All' && d.store !== state.store) return false;
      if (pctOff(d) < state.discount) return false;
      if (q && (d.product + ' ' + d.store + ' ' + d.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var by = {
      discount: function (a, b) { return pctOff(b) - pctOff(a) || (b.usual - b.sale) - (a.usual - a.sale); },
      saving: function (a, b) { return (b.usual - b.sale) - (a.usual - a.sale); },
      price: function (a, b) { return a.sale - b.sale; },
      name: function (a, b) { return a.product.localeCompare(b.product); }
    }[state.sort] || function () { return 0; };
    return list.slice().sort(by);
  }

  function alsoAt(deal) {
    var others = allDeals.filter(function (d) {
      return d.product === deal.product && d.store !== deal.store;
    });
    if (!others.length) return '';
    var bits = others.map(function (o) { return o.store + ' ' + money(o.sale); });
    return '<p class="also-at">Also at: ' + bits.join(' · ') + '</p>';
  }

  function cardHtml(deal) {
    var pct = pctOff(deal);
    var v = verdictOf(pct);
    var saved = deal.usual - deal.sale;
    return '<article class="card">' +
      '<div class="card-top"><span class="card-cat">' + deal.category + '</span>' +
      '<span class="verdict ' + v.cls + '">' + v.label + '</span></div>' +
      '<h2>' + deal.product + '</h2>' +
      '<p class="store">' + deal.store + '</p>' +
      '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
      '<span class="usual">' + money(deal.usual) + '</span></div>' +
      '<p class="save-line">Save ' + money(saved) + '<span class="pct">' + pct + '% off</span></p>' +
      alsoAt(deal) +
      '<a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + ' &nearr;</a>' +
      '<p class="checked-line">Checked ' + CHECKED + ' · via ' + deal.source + '</p>' +
      '</article>';
  }

  function render() {
    var list = filteredDeals();
    grid.innerHTML = list.map(cardHtml).join('');
    document.getElementById('deal-count').textContent = String(allDeals.length);
    resultLine.textContent = 'Showing ' + list.length + ' of ' + allDeals.length + ' deals' +
      (state.category !== 'All' ? ' · ' + state.category : '') +
      (state.store !== 'All' ? ' · ' + state.store : '') +
      (state.discount ? ' · ' + state.discount + '% off or more' : '');
    emptyState.hidden = list.length !== 0;
  }

  function apply() { writeParams(); render(); }

  searchInput.addEventListener('input', function () { state.q = searchInput.value; apply(); });
  storeFilter.addEventListener('change', function () { state.store = storeFilter.value; apply(); });
  discountFilter.addEventListener('change', function () { state.discount = parseInt(discountFilter.value, 10) || 0; apply(); });
  sortOrder.addEventListener('change', function () { state.sort = sortOrder.value; apply(); });
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () { state.category = pill.dataset.category; apply(); });
  });

  fetch('deals.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      allDeals = data.deals;
      readParams();
      render();
    })
    .catch(function () {
      grid.innerHTML = '<p class="empty">Could not load the deals. Please reload the page.</p>';
    });
})();
