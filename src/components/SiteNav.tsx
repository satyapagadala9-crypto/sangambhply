import { restaurant } from '../data/siteContent';

export function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Sangam home">
          Sangam{' '}
          <span>Multi Cuisine Family Restaurant</span>
        </a>
        <div className="nav-links">
          <a className="h" href="#specials">Specials</a>
          <a className="h" href="#menu-top">Menu</a>
          <a className="h" href="#reviews">Reviews</a>
          <a href="#visit">Visit</a>
          <a className="nav-call" href={`tel:${restaurant.phone}`}>Call</a>
        </div>
      </div>
    </nav>
  );
}
