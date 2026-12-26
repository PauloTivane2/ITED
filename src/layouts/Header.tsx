import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  ['Horários', '/#horarios'], ['A igreja', '/#sobre'],
  ['Ministérios', '/#ministerios'], ['Agenda', '/calendario'],
  ['Galeria', '/galeria'], ['Paróquias', '/paroquias'],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 960px)');
    const close = () => setOpen(false);
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !toggle.current?.closest('header')?.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', outside);
    desktop.addEventListener('change', close);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);

  return (
    <header className="mast" onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }} onKeyDown={e => {
      if (open && e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="wrap">
        <a className="skip" href="#conteudo">Saltar para o conteúdo</a>
        <Link to="/" aria-label="ITED — Início" onClick={() => setOpen(false)}>
          <img src="/ited-light.svg" width="128" height="35" alt="ITED" />
        </Link>
        <Link className="short-hours" to="/#horarios" onClick={() => setOpen(false)}>Horários</Link>
        <button ref={toggle} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Fechar' : 'Menu'} {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" aria-label="Principal" data-open={open}>
          {links.map(([label, path]) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}
              aria-current={location.pathname + location.hash === path ? 'location' : undefined}>
              {label}
            </Link>
          ))}
          <Link to="/#contato" onClick={() => setOpen(false)}>Contactos</Link>
        </nav>
      </div>
    </header>
  );
}
