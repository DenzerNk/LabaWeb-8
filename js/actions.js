import { pluralize } from './format.js';
const FAVORITE_FORMS = {
  one: 'вудка',
  few: 'вудки',
  many: 'вудок',
  other: 'вудок',
};
export function formatFavoritesCounter(count) {
  const n = Number(count) || 0;
  return `У вибраному ${n} ${pluralize(n, FAVORITE_FORMS)}`;
}
export function updateFavoritesCounter(counterElement, container) {
  const activeCount = container.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
  counterElement.textContent = formatFavoritesCounter(activeCount);
  return activeCount;
}
function toggleFavorite(button) {
  const isPressed = button.getAttribute('aria-pressed') === 'true';
  const nextPressed = !isPressed;
  button.setAttribute('aria-pressed', String(nextPressed));
  button.textContent = nextPressed ? 'У вибраному' : 'У вибране';
}
function toggleDescription(button, card) {
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  const nextExpanded = !isExpanded;
  const controlsId = button.getAttribute('aria-controls');
  const panel = controlsId ? card.querySelector(`#${CSS.escape(controlsId)}`) : null;
  button.setAttribute('aria-expanded', String(nextExpanded));
  button.textContent = nextExpanded ? 'Сховати опис' : 'Показати опис';
  if (panel) {
    panel.hidden = !nextExpanded;
  }
}
export function createCatalogClickHandler(counterElement) {
  return function handleCatalogClick(event) {
    const button = event.target.closest('[data-action]');
    if (!button || !event.currentTarget.contains(button)) {
      return;
    }

    const card = button.closest('.rod-card');
    if (!card) {
      return;
    }
    if (button.dataset.action === 'favorite') {
      toggleFavorite(button);
      if (counterElement) {
        updateFavoritesCounter(counterElement, event.currentTarget);
      }
    } else if (button.dataset.action === 'toggle-description') {
      toggleDescription(button, card);
    }
  };
}