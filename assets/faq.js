/* Алтайна · Вопросы и ответы — 3 варианта: a «Аккордеон», b «Вкладки», c «Тропа».
   Все тексты — в FAQ ниже. Новый вопрос = новая строка в items, новый раздел = новый объект.
   a — ответ (можно html); need — что должен уточнить бренд; k — слова для поиска.
   Есть a без need → готово; a + need → черновик; только need → заглушка. Пустой раздел не показывается. */
(() => {
const SITE = 'https://reffed.github.io/altayna-7-1/';
const FAQ = [
  { id: 'zakaz', name: 'Заказ и оплата', note: 'От корзины до оплаты', items: [
    { q: 'Как оформить заказ?', k: 'купить корзина', a: `Добавьте средства в корзину, откройте её и укажите имя, телефон, способ доставки и адрес. Проверьте сумму и нажмите «Оформить заказ». <a href="${SITE}catalog.html">Перейти в магазин</a>` },
    { q: 'Нужна ли регистрация?', k: 'войти кабинет аккаунт', a: `Заказать можно и без регистрации. Но бонусы начисляются только тем, кто вошёл в личный кабинет. <a href="${SITE}account.html">Зарегистрироваться</a>`, need: 'оставляем ли заказ без регистрации' },
    { q: 'Чем можно оплатить?', k: 'карта сбп оплата деньги наличные', need: 'способы оплаты — после выбора банка' },
    { q: 'Можно ли изменить или отменить заказ?', k: 'отмена поменять адрес', need: 'до какого момента можно менять заказ и куда писать' },
  ] },
  { id: 'dostavka', name: 'Доставка', note: 'Сколько стоит и как получить', items: [
    { q: 'Сколько стоит доставка?', k: 'бесплатно цена', a: 'При заказе от 2 500 ₽ доставка по России бесплатная. Сумма считается после скидок. Для заказов меньше 2 500 ₽ стоимость видна в корзине.', need: 'цену доставки для заказов до 2 500 ₽' },
    { q: 'Какими службами и за сколько дней доставляете?', k: 'сдэк почта яндекс курьер пункт выдачи срок', a: 'В корзине можно выбрать пункт выдачи СДЭК или Яндекс Доставки, Почту России или курьера.', need: 'окончательный список служб и сроки' },
    { q: 'Как отследить посылку?', k: 'трек номер где заказ', need: 'как покупатель получит трек-номер' },
  ] },
  { id: 'bonusy', name: 'Бонусы и скидки', note: 'Как покупать выгоднее', items: [
    { q: 'Как получить 300 бонусов?', k: 'регистрация подарок друг', a: `Зарегистрируйтесь в личном кабинете — 300 бонусов появятся на счёте сразу. Ещё по 300 бонусов получите вы и ваш друг, если он придёт по вашему приглашению. <a href="${SITE}account.html">В личный кабинет</a>` },
    { q: 'Что дают уровни «Росток», «Кедр» и «Белуха»?', k: 'кешбэк процент', a: 'От уровня зависит, сколько бонусов вернётся с покупки:<ul><li><b>Росток</b> — 5%, с первой покупки</li><li><b>Кедр</b> — 10%, после покупок на 15 000 ₽</li><li><b>Белуха</b> — 15%, после покупок на 40 000 ₽</li></ul>' },
    { q: 'Сколько можно оплатить бонусами?', k: 'списать потратить', a: 'До 25% суммы заказа. 1 бонус = 1 ₽. Списать бонусы можно в корзине, если вы вошли в личный кабинет.' },
    { q: 'Как работает скидка 5% от трёх средств?', k: 'тропа к скидке акция', a: 'Положите в корзину три средства или больше, и скидка 5% применится сама. Одинаковые средства тоже считаются. Скидка сочетается с бонусами.' },
    { q: 'Сгорают ли бонусы?', k: 'срок действия', need: 'срок действия бонусов' },
  ] },
  { id: 'sredstva', name: 'Средства и состав', note: 'Подбор, состав, безопасность', items: [
    { q: 'Как подобрать средство для своей кожи?', k: 'тест линейка сухая комбинированная', a: `Пройдите короткий тест на главной странице: ответите на несколько вопросов о коже и получите подборку ухода. <a href="${SITE}index.html#quiz">Пройти тест</a>` },
    { q: 'Почему крем цвета ягод и не красит ли он кожу?', k: 'йогурт цвет ягодный окрашивает', a: 'Цвет дают сухие экстракты ягод. Кожу крем не окрашивает. Это наш будущий «Ягодный йогурт для тела», он скоро появится в магазине.' },
    { q: 'Как проверить, нет ли аллергии?', k: 'аллергия реакция чувствительная покраснение', a: 'Нанесите немного средства на внутренний сгиб локтя и подождите сутки. Если появились покраснение, зуд или жжение, смойте средство и не пользуйтесь им. Если у вас уже была аллергия на растения или мёд, сначала проверьте состав в карточке товара и посоветуйтесь с врачом.' },
    { q: 'Можно ли пользоваться при беременности и кормлении?', k: 'беременность гв', a: 'Перед применением посоветуйтесь со своим врачом и покажите ему состав средства.', need: 'есть ли средства с ограничениями' },
    { q: 'Какой срок годности и как хранить?', k: 'хранение холодильник', a: 'Срок годности указан на упаковке.', need: 'сроки после вскрытия и температуру хранения' },
    { q: 'Есть ли декларации соответствия?', k: 'сертификат документы еаэс', need: 'номера деклараций' },
  ] },
  { id: 'vozvrat', name: 'Возврат', note: 'Если что-то пошло не так', items: [
    { q: 'Можно ли вернуть косметику?', k: 'вернуть деньги обмен', need: 'условия возврата — после проверки юристом' },
    { q: 'Что делать, если пришло повреждённое или не то?', k: 'брак разбилось ошибка', need: 'куда писать, какие фото нужны и за сколько дней решаем' },
  ] },
  { id: 'brend', name: 'О бренде', note: 'Кто мы и где нас найти', items: [
    { q: 'Почему Алтай?', k: 'производство фирсово', a: `Здесь наше производство: мы сами разрабатываем рецептуры и варим косметику в предгорьях Алтая. В формулах соединяем экстракты алтайских растений с современными активами. <a href="${SITE}istoriya.html">Наша история</a>` },
    { q: 'Почему здесь дешевле, чем на маркетплейсах?', k: 'озон ozon цена', a: 'Вы покупаете напрямую у производителя, поэтому в цене нет комиссии маркетплейса. А ещё здесь действуют бонусы.' },
    { q: 'Где купить офлайн?', k: 'магазин адрес', need: 'адреса магазинов' },
    { q: 'Как с вами связаться?', k: 'телефон почта telegram контакты', need: 'телефон, почту, мессенджер и часы ответа' },
  ] },
];

const M = window.FAQ_MODE, app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = FAQ.filter(s => s.items && s.items.length);
const pl = (n, a) => a[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 1 : 2];
const cnt = n => `${n} ${pl(n, ['вопрос', 'вопроса', 'вопросов'])}`;
const qa = (x, s, i) => `<details class="qa" id="${s.id}-${i + 1}"><summary><span>${x.q}</span><i aria-hidden="true"></i></summary><div class="ans">${x.a ? `<div>${x.a}</div>` : ''}${x.need || !x.a ? `<p class="need">✎ ${x.a ? 'Бренд уточнит' : 'Ответ готовит бренд'}${x.need ? ': ' + x.need : ''}</p>` : ''}</div></details>`;
const list = s => `<div class="qas">${s.items.map((x, i) => qa(x, s, i)).join('')}</div>`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const V = {
  a() {
    app.innerHTML = `<div class="wrap a-w"><div class="a-top"><label class="find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" id="find" placeholder="Найти ответ" aria-label="Найти ответ" autocomplete="off"></label>
      <nav class="chips" aria-label="Разделы">${S.map(s => `<a class="chip" href="#${s.id}">${s.name}</a>`).join('')}</nav></div>
      <p class="found" id="found" role="status"></p>
      <div class="a-trail">${S.map(s => `<section class="a-sec" id="${s.id}"><h2>${s.name}</h2>${list(s)}</section>`).join('')}</div></div>`;
    const norm = t => t.toLowerCase().replace(/ё/g, 'е');
    const text = {}; S.forEach(s => s.items.forEach((x, i) => { text[`${s.id}-${i + 1}`] = norm([s.name, x.q, x.a || '', x.k || ''].join(' ').replace(/<[^>]+>/g, ' ')); }));
    $('#find').oninput = e => {
      // окончание отбрасываем, чтобы «доставку» находило «доставка»
      const w = norm(e.target.value).split(/[^a-zа-я0-9]+/).filter(Boolean).map(x => x.length > 5 ? x.slice(0, -2) : x.length > 4 ? x.slice(0, -1) : x);
      let n = 0;
      $$('.qa').forEach(d => { const ok = w.every(x => text[d.id].includes(x)); d.hidden = !ok; if (ok) n++; if (!w.length) d.open = false; });
      $$('.a-sec').forEach(s => { s.hidden = !$$('.qa', s).some(d => !d.hidden); });
      $('.chips').hidden = !!w.length;
      $('#found').textContent = !w.length ? '' : n ? `Нашлось: ${cnt(n)}` : 'Ничего не нашлось. Попробуйте другое слово или напишите нам.';
    };
  },
  b() {
    app.innerHTML = `<div class="wrap b-w"><div class="b-tabs" role="tablist" aria-label="Разделы">${S.map(s => `<button type="button" role="tab" id="t-${s.id}" aria-controls="${s.id}"><b>${s.name}</b><small>${cnt(s.items.length)}</small></button>`).join('')}</div>
      <div class="b-pan">${S.map(s => `<section role="tabpanel" id="${s.id}" aria-labelledby="t-${s.id}"><h2>${s.name}</h2><p class="note">${s.note || ''}</p>${list(s)}</section>`).join('')}</div></div>`;
    const tabs = $$('[role=tab]'), bar = $('.b-tabs');
    const wide = matchMedia('(min-width: 900px)');
    const ori = () => bar.setAttribute('aria-orientation', wide.matches ? 'vertical' : 'horizontal'); ori(); wide.addEventListener('change', ori);
    V.pick = id => {
      tabs.forEach(t => { const on = t.id === 't-' + id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); });
      $$('[role=tabpanel]').forEach(p => { p.hidden = p.id !== id; });
    };
    tabs.forEach((t, i) => {
      t.onclick = () => V.pick(t.id.slice(2));
      t.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); };
    });
    V.pick(S[0].id);
  },
  c() {
    const way = ['M50 0 C50 20 12 28 12 50 S50 80 50 100', 'M50 0 C50 20 88 28 88 50 S50 80 50 100'];
    const svg = (i, c) => `<svg class="${c}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${way[i % 2]}"/></svg>`;
    app.innerHTML = `<div class="wrap c-w">${S.map((s, i) => `<section class="c-st${i % 2 ? ' r' : ''}" id="${s.id}"><div class="c-h"><span class="eyebrow">Стоянка ${i + 1}</span><h2>${s.name}</h2><p class="note">${s.note || ''}</p></div>
      <div class="c-way">${svg(i, 'bg')}${svg(i, 'go')}<b>${i + 1}</b></div>${list(s)}</section>`).join('')}<div class="c-peak" aria-hidden="true"><svg viewBox="0 0 120 60"><path d="M4 56 38 18 52 32 72 6 116 56Z"/><path class="sn" d="m61 20 11-14 12 14-7-2-5 5-5-5z"/></svg></div></div>`;
    let tick = 0;
    const draw = () => { tick = 0; const y = innerHeight * .62; $$('.c-way').forEach(w => { const r = w.getBoundingClientRect(), k = Math.max(0, Math.min(1, (y - r.top) / r.height)); w.style.setProperty('--rest', (1 - k) * 100 + '%'); w.classList.toggle('on', k > 0); }); };
    const ask = () => { if (!tick) tick = requestAnimationFrame(draw); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
    new ResizeObserver(ask).observe(app); draw();
  },
};
V[M]();

document.body.insertAdjacentHTML('afterbegin', `<header class="hdr"><div class="wrap"><a href="${SITE}" aria-label="На сайт «Алтайны»"><img src="img/logo-blue.png" alt="Алтайна"></a><a class="back" href="${SITE}">На сайт</a></div></header>`);
app.insertAdjacentHTML('beforeend', `<div class="wrap"><section class="ask"><h2>Не нашли ответ?</h2><p>Напишите нам, и мы поможем с выбором и заказом.</p><p class="need">✎ Контакты готовит бренд: телефон, почта, мессенджер, часы ответа</p></section></div>`);

// ссылка вида #dostavka-2 открывает нужный вопрос, #dostavka — раздел
const go = () => {
  const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!el) return;
  const sec = el.closest('section[id]'); if (V.pick && sec) V.pick(sec.id);
  if (el.matches('.qa')) el.open = true;
  el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
};
addEventListener('hashchange', go); go();
})();
