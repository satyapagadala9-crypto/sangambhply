import { restaurant } from '../data/siteContent';

export function HeroSection() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <div className="te" lang="te">సంగం</div>
          <h1>Sangam</h1>
          <div className="full">Multi Cuisine Family Restaurant</div>
          <p>In Bhupalpally, Telangana. Biryani, tandoor, Andhra curries, Chinese starters and more.</p>
          <div className="cta">
            <a className="btn" href={`tel:${restaurant.phone}`}>Call {restaurant.displayPhone}</a>
            <a className="btn ghost" href="#menu-top">See the menu</a>
          </div>
        </div>
        <div className="plate">
          <img
            src="/images/sangam-special-biryani.jpg"
            alt="Sangam special biryani in a copper bowl"
            fetchPriority="high"
          />
        </div>
      </div>
    </header>
  );
}
