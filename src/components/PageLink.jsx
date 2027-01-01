import { Link, useLocation, useNavigate } from 'react-router-dom';
import { withTransition } from '../lib/transition';

/* Lien interne avec fondu de page. Clic avec Cmd, Ctrl, Maj ou le bouton du milieu :
   comportement normal du navigateur. */
export default function PageLink({ to, onClick, ...rest }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const click = e => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (to.split('#')[0] === pathname) return; // même page : Link s'en charge
    e.preventDefault();
    withTransition(() => navigate(to));
  };
  return <Link to={to} onClick={click} {...rest} />;
}
