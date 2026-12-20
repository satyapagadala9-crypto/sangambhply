import { restaurant } from '../data/siteContent';

export function VisitSection() {
  return (
    <section className="visit-section" id="visit">
      <div className="wrap contact">
        <div>
          <h2>Visit us</h2>
          <h3 className="address-title">Address</h3>
          <p>
            {restaurant.name}
            <br />
            {restaurant.address[0]}
            <br />
            {restaurant.address[1]}
          </p>
          <a className="btn" href={restaurant.directions} rel="noopener noreferrer" target="_blank">
            Get directions
          </a>
        </div>
        <div>
          <h3 className="call-title">Call to order or reserve</h3>
          <a className="big" href={`tel:${restaurant.phone}`}>{restaurant.displayPhone}</a>
          <p className="sub">Thank you. Please come again.</p>
        </div>
      </div>
    </section>
  );
}
