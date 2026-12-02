import { createCard } from './card.js';
export function createEmptyState(message = 'Позицій каталогу не знайдено') {
  const item = document.createElement('li');
  item.className = 'catalog__empty';
  item.textContent = message;
  return item;
}
export function renderCatalog(items, container, template) {
  if (!Array.isArray(items) || items.length === 0) {
    container.replaceChildren(createEmptyState());
    return 0;
  }
  const elements = items.map((item) => createCard(item, template));
  container.replaceChildren(...elements);
  return elements.length;
}