export type Route = 'presentation' | 'presenter';

export function currentRoute(): Route {
  const params = new URLSearchParams(window.location.search);
  return params.get('presenter') ? 'presenter' : 'presentation';
}
