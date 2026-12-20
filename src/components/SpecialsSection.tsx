import { restaurantReasons, specialDishes } from '../data/siteContent';

export function SpecialsSection() {
  return (
    <section id="specials">
      <div className="wrap">
        <h2>Sangam specials</h2>
        <p className="sub">Spicy, juicy and grilled to perfection. These are the dishes people come back for.</p>
        <div className="dishes">
          {specialDishes.map((dish) => (
            <article className="dish" key={dish.name}>
              <img src={dish.image} alt={dish.alt} loading="lazy" />
              <div className="dish-copy">
                <h3>{dish.name}</h3>
                <p>{dish.description} <b>{dish.price}</b></p>
              </div>
            </article>
          ))}
        </div>
        <div className="why">
          {restaurantReasons.map((reason) => (
            <div key={reason.title}>
              <b>{reason.title}</b>
              {reason.description}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
