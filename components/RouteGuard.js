import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { favouritesAtom } from '@/store';
import { useAtom } from 'jotai';
import { getFavourites } from '@/lib/userData';
import { isAuthenticated } from '@/lib/authenticate';

const PUBLIC_PATHS = ['/login' , '/register' , '/about' , '/_error'];

export default function RouteGuard(props) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

  async function updateAtom () {
    setFavouritesList(await getFavourites());
  }

  useEffect(() => {
    if(isAuthenticated()){
      updateAtom();
    }
    authCheck(router.pathname);
    router.events.on('routeChangeComplete', authCheck);
    return () => {
      router.events.off('routeChangeComplete', authCheck);
    };
  }, []);

  function authCheck(url) {
    const path = url.split('?')[0];
    if (!isAuthenticated() && !PUBLIC_PATHS.includes(path)) {
      setAuthorized(false);
      router.push('/login');
    }else{
        setAuthorized(true);
    }
  }

  return <>{authorized && props.children}</>
}
