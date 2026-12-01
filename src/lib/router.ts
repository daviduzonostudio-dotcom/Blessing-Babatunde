import { useCallback, useEffect, useState } from 'react';

type Route = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

const VALID_ROUTES: Route[] = ['home', 'about', 'services', 'portfolio', 'contact'];

function parsePath(): { route: Route; hash: string } {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const segment = path === '/' ? 'home' : path.replace(/^\//, '');
  const route = VALID_ROUTES.includes(segment as Route) ? (segment as Route) : 'home';
  return { route, hash: window.location.hash };
}

export function useRoute() {
  const [route, setRouteState] = useState<Route>(() => parsePath().route);
  const [hash, setHashState] = useState<string>(() => parsePath().hash);

  useEffect(() => {
    const onPop = () => {
      const next = parsePath();
      setRouteState(next.route);
      setHashState(next.hash);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route, hash]);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const segment = pathPart === '/' || pathPart === '' ? 'home' : pathPart.replace(/^\//, '');
    const next = VALID_ROUTES.includes(segment as Route) ? (segment as Route) : 'home';
    const nextHash = hashPart ? `#${hashPart}` : '';
    window.history.pushState(null, '', `/${next === 'home' && !nextHash ? '' : next}${nextHash ? `#${hashPart}` : ''}`);
    setRouteState(next);
    setHashState(nextHash);
  }, []);

  return { route, navigate, setRoute: setRouteState, setHash: setHashState };
}

export type { Route };

let navigateFn: ((to: string) => void) | null = null;

export function setNavigate(fn: (to: string) => void) {
  navigateFn = fn;
}

export function navigate(to: string) {
  navigateFn?.(to);
}

