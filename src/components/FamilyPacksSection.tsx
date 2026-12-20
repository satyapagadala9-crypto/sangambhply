import { familyPacks } from '../data/siteContent';

export function FamilyPacksSection() {
  return (
    <section>
      <div className="wrap">
        <h2>Eating together</h2>
        <p className="sub">Family packs for the whole table.</p>
        <div className="fam">
          {familyPacks.map((pack) => (
            <div key={pack.name}>
              <b>{pack.price}</b>
              {pack.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
