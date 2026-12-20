import { LeatherToneId } from '../types';

export type Route =
  | { name: 'home' }
  | { name: 'collection'; category?: string }
  | { name: 'product'; productId: string; toneId?: LeatherToneId }
  | { name: 'story' }
  | { name: 'contact' }
  | { name: 'checkout' }
  | { name: 'orders' };

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#/, '') || '/';
  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const path = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const params = new URLSearchParams(rawQuery);

  if (path === '/' || path === '') {
    return { name: 'home' };
  }
  if (path === '/kolekcija') {
    const category = params.get('kat') ?? undefined;
    return { name: 'collection', category };
  }
  if (path.startsWith('/proizvod/')) {
    const productId = decodeURIComponent(path.replace('/proizvod/', '').split('/')[0]);
    const toneParam = params.get('boja') as LeatherToneId | null;
    return {
      name: 'product',
      productId,
      toneId: toneParam ?? undefined,
    };
  }
  if (path === '/prica') {
    return { name: 'story' };
  }
  if (path === '/kontakt') {
    return { name: 'contact' };
  }
  if (path === '/naplata') {
    return { name: 'checkout' };
  }
  if (path === '/narudzbe') {
    return { name: 'orders' };
  }
  return { name: 'home' };
}

export function buildHash(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'collection':
      return route.category && route.category !== 'all'
        ? `#/kolekcija?kat=${encodeURIComponent(route.category)}`
        : '#/kolekcija';
    case 'product':
      return route.toneId
        ? `#/proizvod/${encodeURIComponent(route.productId)}?boja=${encodeURIComponent(route.toneId)}`
        : `#/proizvod/${encodeURIComponent(route.productId)}`;
    case 'story':
      return '#/prica';
    case 'contact':
      return '#/kontakt';
    case 'checkout':
      return '#/naplata';
    case 'orders':
      return '#/narudzbe';
  }
}

export function navigateTo(route: Route): void {
  const next = buildHash(route);
  if (window.location.hash !== next) {
    window.location.hash = next;
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
