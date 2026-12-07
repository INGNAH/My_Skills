export const ratingsKey = 'skill-handbook:ratings';

export const installedKey = 'skill-handbook:installed';

function readValues<T>(key: string, valid: (value: unknown) => value is T): Record<string, T> {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}');
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, T] => valid(entry[1])));
  } catch {
    return {};
  }
}

export function readRatings() {
  return readValues(ratingsKey, (n): n is number | null =>
    n === null || (typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 5));
}

export function readInstalled() {
  return readValues(installedKey, (value): value is boolean => typeof value === 'boolean');
}

export function syncSkillCardRatings() {
  const ratings = readRatings();
  for (const card of document.querySelectorAll<HTMLElement>('[data-skill-item]')) {
    const { slug = '' } = card.dataset;
    card.dataset.builtRating ??= card.dataset.rating || '';
    const rating = Object.hasOwn(ratings, slug) ? String(ratings[slug] ?? '') : card.dataset.builtRating;
    card.dataset.rating = rating;
    const tags = card.querySelector<HTMLElement>('.fallback-tags');
    if (tags) tags.hidden = Boolean(rating || card.querySelector('.tool-badges'));
    const stars = card.querySelector<HTMLElement>('.rating-stars')!;
    stars.hidden = !rating;
    stars.title = '推荐指数 ' + rating + '/5';
    stars.setAttribute('aria-label', stars.title);
    stars.querySelectorAll('svg').forEach((svg, index) => {
      const on = index < Number(rating);
      svg.setAttribute('fill', on ? 'currentColor' : 'none');
      svg.classList.toggle('star-on', on);
      svg.classList.toggle('star-off', !on);
    });
  }
}
