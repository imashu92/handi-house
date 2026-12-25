// Shared by every page: the cart (your handi), the menu grid, WhatsApp messages and the open/closed line.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const dish = id => MENU.find(m => m.id === id), KEY = 'handi-cart';
  const wa = text => `https://wa.me/${PHONE}${text ? '?text=' + encodeURIComponent(text) : ''}`;

  let cart = {};
  const read = raw => {
    let saved = {};
    try { saved = JSON.parse(raw) || {}; } catch {}
    cart = Object.fromEntries(Object.entries(saved).filter(([id, q]) => dish(id) && Number.isInteger(q) && q > 0));
  };
  try { read(localStorage.getItem(KEY)); } catch {}
  window.handi = {items: () => Object.entries(cart).map(([id, q]) => ({...dish(id), q}))};

  const icon = d => `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${d}"/></svg>`;
  const stepper = m => `<div class="step" data-id="${m.id}" data-q="${cart[m.id] || 0}"><button type="button" class="minus" data-sub="${m.id}" aria-label="Remove one ${m.name}">${icon('M3 9h12')}</button><output>${cart[m.id] || 0}</output><button type="button" data-add="${m.id}" aria-label="Add ${m.name}">${icon('M3 9h12M9 3v12')}</button></div>`;

  // ---- fill in anything that names a dish
  $$('[data-price]').forEach(e => { e.textContent = `₹${dish(e.dataset.price).price}`; });
  $$('[data-text]').forEach(e => { e.textContent = dish(e.dataset.text).text; });
  $$('[data-more]').forEach(e => {
    e.innerHTML = e.dataset.more.split(' ').map(dish).map(m => `<button type="button" data-add="${m.id}" aria-label="Add ${m.name}, ₹${m.price}">${m.name} ₹${m.price}</button>`).join('');
  });
  const groups = [...new Set(MENU.map(m => m.group))];
  $$('[data-menu]').forEach(e => {
    e.innerHTML = groups.map(g => `<section data-group="${g}"><h3>${g}</h3><ul>${MENU.filter(m => m.group === g).map(m =>
      `<li><img src="images/menu/${m.id}.webp" alt="${m.name}" width="480" height="480" loading="lazy" decoding="async"><strong>${m.name}</strong><p>${m.text}</p><div class="buy"><b>₹${m.price}</b>${stepper(m)}</div></li>`).join('')}</ul></section>`).join('');
  });

  function paint() {
    const list = window.handi.items(), n = list.reduce((a, m) => a + m.q, 0), sum = list.reduce((a, m) => a + m.q * m.price, 0);
    const pill = $('#cart');
    if (pill) { $('span', pill).textContent = n ? `${n} in your handi, ₹${sum}` : 'Your handi'; pill.classList.toggle('empty', !n); }
    const order = $('#order');
    if (order) {
      $('h2', order).textContent = n ? 'In your handi' : 'Your handi is empty';
      $('.note', order).textContent = n ? 'WhatsApp opens with this order written out. You press send.' : 'Add a dish and watch it drop in.';
      const held = document.activeElement?.closest('#lines') ? {...document.activeElement.dataset} : null; // keep keyboard focus across the redraw
      $('#lines').innerHTML = list.map(m => `<li><span>${m.name}</span><b>₹${m.q * m.price}</b>${stepper(m)}</li>`).join('');
      if (held) ($(held.add ? `#lines [data-add="${held.add}"]` : `#lines [data-sub="${held.sub}"]`) || $('#send')).focus({preventScroll: true});
      $('#total').textContent = n ? `Total ₹${sum}` : '';
      $('#send').textContent = n ? 'Send order on WhatsApp' : 'Message us on WhatsApp';
      $('#send').href = wa(n ? `Hello Handi House, I want to order:\n${list.map(m => `${m.q} x ${m.name} (₹${m.q * m.price})`).join('\n')}\nTotal ₹${sum}. Please confirm.` : '');
    }
    $$('.step').forEach(s => { const q = cart[s.dataset.id] || 0; s.dataset.q = q; $('output', s).textContent = q; });
    dispatchEvent(new Event('handi'));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add],[data-sub]');
    if (!b) return;
    const id = b.dataset.add || b.dataset.sub, q = (cart[id] || 0) + (b.dataset.add ? 1 : -1), pill = $('#cart');
    if (q > 0) cart[id] = q; else delete cart[id];
    if (b.dataset.add && pill) {
      pill.classList.add('pop'); clearTimeout(pill.timer); pill.timer = setTimeout(() => pill.classList.remove('pop'), 420);
      $('#said').textContent = `${dish(id).name} added, ${q} in your handi`;
    }
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
    paint();
  });
  addEventListener('storage', e => { if (e.key === KEY) { read(e.newValue); paint(); } });
  paint();

  // ---- menu page: show one group at a time
  const tabs = $('#groups');
  if (tabs) {
    tabs.innerHTML = ['All', ...groups].map((g, i) => `<button type="button" aria-pressed="${!i}">${g}</button>`).join('');
    tabs.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', tabs).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('[data-group]').forEach(s => { s.hidden = b.textContent !== 'All' && s.dataset.group !== b.textContent; });
    });
  }

  // ---- the contact form writes a WhatsApp message
  $('#contact')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.open(wa(`Hello Handi House,\n\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nPurpose: ${f.get('purpose')}\nMessage: ${f.get('message')}`), '_blank', 'noopener');
  });

  // ---- phones without the popover feature get a plain toggle for the site menu
  if (!('popover' in HTMLElement.prototype)) $('#navbtn').addEventListener('click', () => $('#nav').classList.toggle('show'));

  // ---- open now? always on Shipur time
  const hour = +new Intl.DateTimeFormat('en-GB', {hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Kolkata'}).format(new Date());
  $$('[data-open]').forEach(e => { e.textContent = hour >= 8 && hour < 23 ? 'Open now, until 11 PM' : 'Closed now, opens at 8 AM'; });
}
