import { Link, NavLink } from 'react-router-dom';

const nav = [['/aalvira.html', 'Aalvira'], ['/erp.html', 'ERP'], ['/website.html', 'Website'], ['/vision.html', 'Vision'], ['/marketing.html', 'Marketing'], ['/research.html', 'Research']];
const menu = [['/', 'Home'], ['/aalvira.html', 'Aalvira'], ['/erp.html', 'AUM ERP'], ['/website.html', 'Client website'], ['/vision.html', 'AUM Vision'], ['/marketing.html', 'Marketing Hub'], ['/research.html', 'IEEE research']];

export default function Header({ open, onToggle, onChoose }) {
  return (
    <>
      <header className="top">
        <Link to="/" className="brand" data-magnetic="">Hiren<em>Gorasia</em></Link>
        <nav className="links" aria-label="Main">
          {nav.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <div className="top-actions">
          <button className="theme-btn" type="button" aria-label="Switch colour theme"><svg viewBox="0 0 24 24" aria-hidden="true"><g className="rays"><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M19.8 4.2l-2.1 2.1M6.3 17.7l-2.1 2.1" /></g><circle className="core" cx="12" cy="12" r="5" /><circle className="bite" cx="16.5" cy="8" r="7.5" /></svg></button>
          <a href="#contact" className="pill">Let's talk</a>
          <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={onToggle}><i></i><i></i></button>
        </div>
      </header>
      <div className="menu" id="menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="All pages">
          {menu.map(([to, label], i) => <NavLink key={to} to={to} end onClick={onChoose}><small>0{i}</small>{label}</NavLink>)}
        </nav>
      </div>
    </>
  );
}
