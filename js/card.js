import { buildDetailsUrl, formatDate, formatPrice } from './format.js';
export function createCard(item, template) {
  const fragment = template.content.cloneNode(true);
  const li = fragment.querySelector('.catalog-list__item');
  const article = fragment.querySelector('.rod-card');
  article.dataset.id = item.id;
  article.dataset.inStock = String(Boolean(item.inStock));
  const titleLink = fragment.querySelector('.rod-card__title a');
  titleLink.textContent = item.title;
  titleLink.href = buildDetailsUrl(item.id);
  const img = fragment.querySelector('.rod-card__img');
  img.src = item.image;
  img.alt = item.imageAlt;
  img.title = item.title;
  const source = fragment.querySelector('.rod-card__media source');
  if (source) {
    source.srcset = `${item.image} 400w, ${item.image} 800w`;
  }
  const categoryBadge = fragment.querySelector('.rod-card__badges .badge');
  categoryBadge.dataset.category = item.category;
  categoryBadge.textContent = item.categoryLabel;
  const stockPill = fragment.querySelector('.rod-card__badges .status-pill');
  stockPill.dataset.inStock = String(Boolean(item.inStock));
  stockPill.textContent = item.inStock ? 'В інвентарі' : 'Немає в інвентарі';
  const timeEl = fragment.querySelector('.rod-card__meta time');
  timeEl.dateTime = item.addedAt;
  timeEl.textContent = formatDate(item.addedAt);
  const descEl = fragment.querySelector('.rod-card__desc');
  descEl.textContent = item.description;
  const extraDescId = `desc-${item.id}`;
  const extraDescEl = fragment.querySelector('.rod-card__extra-desc');
  extraDescEl.id = extraDescId;
  extraDescEl.hidden = true;
  extraDescEl.textContent = item.fullDescription;
  const toggleBtn = fragment.querySelector('[data-action="toggle-description"]');
  toggleBtn.setAttribute('aria-controls', extraDescId);
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.textContent = 'Показати опис';
  const favBtn = fragment.querySelector('[data-action="favorite"]');
  favBtn.setAttribute('aria-pressed', 'false');
  favBtn.textContent = 'У вибране';
  const priceEl = fragment.querySelector('.rod-card__price');
  priceEl.value = String(item.price);
  priceEl.textContent = formatPrice(item.price);
  const detailsLink = fragment.querySelector('.rod-card__details-link');
  detailsLink.href = buildDetailsUrl(item.id);
  detailsLink.textContent = 'Деталі';
  return li;
}