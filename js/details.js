import { formatDate, formatPrice } from './format.js';
function createSpecRow(labelText, valueNode) {
  const row = document.createElement('div');
  row.className = 'spec-list__row';
  const dt = document.createElement('dt');
  dt.textContent = labelText;
  const dd = document.createElement('dd');
  dd.append(valueNode);
  row.append(dt, dd);
  return row;
}
function createVariantRow(variant) {
  const tr = document.createElement('tr');
  const th = document.createElement('th');
  th.scope = 'row';
  th.textContent = variant.name;
  const tdSpeed = document.createElement('td');
  tdSpeed.className = 'num';
  tdSpeed.textContent = `${variant.lureSpeed}%`;
  const tdLuck = document.createElement('td');
  tdLuck.className = 'num';
  tdLuck.textContent = `+${variant.luckBonus}%`;
  const tdWeight = document.createElement('td');
  tdWeight.className = 'num';
  tdWeight.textContent = `${variant.maxWeightKg} кг`;
  tr.append(th, tdSpeed, tdLuck, tdWeight);
  return tr;
}
export function renderNotFound(container) {
  document.title = 'Позицію не знайдено – Fisch: Енциклопедія Рибалки';
  const wrapper = document.createElement('section');
  const heading = document.createElement('h1');
  heading.textContent = 'Позицію не знайдено';
  const text = document.createElement('p');
  text.className = 'measure';
  text.textContent = 'Вудка з таким ідентифікатором відсутня у каталозі або параметр id не передано в адресному рядку.';
  const backLink = document.createElement('a');
  backLink.href = 'index.html';
  backLink.className = 'btn btn--primary';
  backLink.textContent = 'Повернутися до каталогу';
  wrapper.append(heading, text, backLink);
  container.replaceChildren(wrapper);
}
export function renderRodDetails(rod, container) {
  document.title = `${rod.title} – Fisch: Енциклопедія Рибалки`;
  const navBreadcrumbs = document.createElement('nav');
  navBreadcrumbs.setAttribute('aria-label', 'Хлібні крихти');
  navBreadcrumbs.className = 'breadcrumbs';
  const ol = document.createElement('ol');
  ol.className = 'breadcrumbs__list';
  const liCatalog = document.createElement('li');
  liCatalog.className = 'breadcrumbs__item';
  const aCatalog = document.createElement('a');
  aCatalog.href = 'index.html';
  aCatalog.textContent = 'Каталог';
  liCatalog.append(aCatalog);
  const liCat = document.createElement('li');
  liCat.className = 'breadcrumbs__item';
  const aCat = document.createElement('a');
  aCat.href = 'index.html#catalog-section';
  aCat.textContent = rod.categoryLabel;
  liCat.append(aCat);
  const liCurrent = document.createElement('li');
  liCurrent.className = 'breadcrumbs__item';
  liCurrent.setAttribute('aria-current', 'page');
  liCurrent.textContent = rod.title;
  ol.append(liCatalog, liCat, liCurrent);
  navBreadcrumbs.append(ol);
  const article = document.createElement('article');
  const h1 = document.createElement('h1');
  h1.textContent = rod.title;
  const layout = document.createElement('div');
  layout.className = 'details-layout';
  const figure = document.createElement('figure');
  figure.className = 'details-layout__media';
  const img = document.createElement('img');
  img.src = rod.image;
  img.alt = rod.imageAlt;
  img.className = 'details-hero-img';
  img.width = 600;
  img.height = 400;
  const caption = document.createElement('figcaption');
  caption.textContent = `Зовнішній вигляд вудки ${rod.title} у грі Fisch`;
  figure.append(img, caption);
  const specsSection = document.createElement('section');
  specsSection.className = 'details-layout__specs';
  const specsHeading = document.createElement('h2');
  specsHeading.textContent = 'Основні характеристики';
  const dl = document.createElement('dl');
  dl.className = 'spec-list';
  const badgeSpan = document.createElement('span');
  badgeSpan.className = 'badge';
  badgeSpan.dataset.category = rod.category;
  badgeSpan.textContent = rod.categoryLabel;
  const priceData = document.createElement('data');
  priceData.className = 'rod-card__price';
  priceData.value = String(rod.price);
  priceData.textContent = formatPrice(rod.price);
  const timeEl = document.createElement('time');
  timeEl.dateTime = rod.addedAt;
  timeEl.textContent = formatDate(rod.addedAt);
  const stockSpan = document.createElement('span');
  stockSpan.className = 'status-pill';
  stockSpan.dataset.inStock = String(Boolean(rod.inStock));
  stockSpan.textContent = rod.inStock ? 'В інвентарі' : 'Немає в інвентарі';
  dl.append(
    createSpecRow('Категорія', badgeSpan),
    createSpecRow('Вартість', priceData),
    createSpecRow('Дата випуску', timeEl),
    createSpecRow('Наявність в інвентарі', stockSpan),
  );
  specsSection.append(specsHeading, dl);
  const descSection = document.createElement('section');
  descSection.className = 'details-layout__full';
  const descHeading = document.createElement('h2');
  descHeading.textContent = 'Опис вудки';
  const p1 = document.createElement('p');
  p1.className = 'measure';
  p1.textContent = rod.description;
  const p2 = document.createElement('p');
  p2.className = 'measure';
  p2.textContent = rod.fullDescription;
  descSection.append(descHeading, p1, p2);
  const tableSection = document.createElement('section');
  tableSection.className = 'details-layout__full';
  const tableHeading = document.createElement('h2');
  tableHeading.textContent = 'Модифікації та характеристики';
  const table = document.createElement('table');
  table.className = 'data-table';
  const captionTable = document.createElement('caption');
  captionTable.textContent = `Порівняння характеристик ${rod.title}`;
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Варіант модифікації', 'Швидкість приманки', 'Бонус удачі', 'Макс. вага'].forEach((titleText, idx) => {
    const th = document.createElement('th');
    th.scope = 'col';
    if (idx > 0) {
      th.className = 'num';
    }
    th.textContent = titleText;
    headRow.append(th);
  });
  thead.append(headRow);
  const tbody = document.createElement('tbody');
  (rod.variants ?? []).forEach((variant) => {
    tbody.append(createVariantRow(variant));
  });
  table.append(captionTable, thead, tbody);
  tableSection.append(tableHeading, table);
  layout.append(figure, specsSection, descSection, tableSection);
  const backP = document.createElement('p');
  const backLink = document.createElement('a');
  backLink.href = 'index.html';
  backLink.textContent = 'Повернутися до каталогу вудок';
  backP.append(backLink);
  article.append(h1, layout, backP);
  container.replaceChildren(navBreadcrumbs, article);
}