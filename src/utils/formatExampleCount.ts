const plural = new Intl.PluralRules('ru');

export function formatExampleCount(count: number): string {
  const form = plural.select(count);
  const word = form === 'one' ? 'пример' : form === 'few' ? 'примера' : 'примеров';
  return `${count} ${word}`;
}
