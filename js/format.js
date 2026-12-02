const numberFormatter = new Intl.NumberFormat('uk-UA', {
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

const pluralRules = new Intl.PluralRules('uk-UA');

export function formatPrice(value) {
  const num = Number(value);
  return `${numberFormatter.format(Number.isFinite(num) ? num : 0)} C$`;
}

export function formatDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? String(isoDate) : dateFormatter.format(parsed);
}

export function pluralize(count, forms) {
  const category = pluralRules.select(Number(count) || 0);
  return forms[category] ?? forms.other;
}

export function buildDetailsUrl(id, baseUrl = window.location.href) {
  const url = new URL('details.html', baseUrl);
  url.searchParams.set('id', String(id));
  return url.toString();
}