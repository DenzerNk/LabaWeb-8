import { RODS } from './data.js';
import { requireElement } from './dom.js';
import { renderNotFound, renderRodDetails } from './details.js';
const detailsContainer = requireElement('#details-container');
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const rod = id ? RODS.find((entry) => entry.id === id) : null;
if (!rod) {
  renderNotFound(detailsContainer);
} else {
  renderRodDetails(rod, detailsContainer);
}