import { useMemo, useState } from 'react';
import { MENU_CATEGORIES } from '../data/menu';

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const searchTerm = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    return MENU_CATEGORIES.flatMap((category) => {
      if (selectedCategory !== 'All' && category.name !== selectedCategory && !searchTerm) {
        return [];
      }

      const items = category.items.filter(
        (item) =>
          !searchTerm ||
          item.name.toLowerCase().includes(searchTerm) ||
          category.name.toLowerCase().includes(searchTerm),
      );

      return items.length ? [{ ...category, items }] : [];
    });
  }, [searchTerm, selectedCategory]);

  return (
    <section id="menu-top">
      <div className="wrap">
        <h2>The menu</h2>
        <p className="sub">Soups to biryani, all in one place. Prices in rupees.</p>
        <div className="tools">
          <div className="chips" role="group" aria-label="Menu categories">
            {['All', ...MENU_CATEGORIES.map((category) => category.name)].map((category) => (
              <button
                aria-pressed={selectedCategory === category}
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
          <input
            aria-label="Search dishes"
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search dishes, e.g. paneer, fish, biryani"
            type="search"
            value={query}
          />
        </div>
        <div className="menu-results" aria-live="polite">
          {visibleCategories.length ? (
            visibleCategories.map((category) => (
              <div className="cat" key={category.name}>
                <h3>
                  <span
                    aria-label={category.vegetarian ? 'Vegetarian' : 'Non-vegetarian'}
                    className={`dot${category.vegetarian ? '' : ' nv'}`}
                    role="img"
                    title={category.vegetarian ? 'Vegetarian' : 'Non-vegetarian'}
                  />
                  {category.name}
                </h3>
                <div className="items">
                  {category.items.map((item) => (
                    <div className="it" key={`${item.name}-${item.price}`}>
                      <i>{item.name}</i>
                      <b>₹{item.price}</b>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="empty">No dishes match your search. Try a shorter word.</p>
          )}
        </div>
        <p className="note">Prices may change. Please confirm with the restaurant when ordering.</p>
      </div>
    </section>
  );
}
