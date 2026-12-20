import { guestReviews } from '../data/siteContent';

export function ReviewsSection() {
  return (
    <section className="band" id="reviews">
      <div className="wrap">
        <h2>What guests say</h2>
        <div className="rev">
          {guestReviews.map((review) => (
            <blockquote key={review}>
              <div className="st" aria-label="5 stars" role="img">★★★★★</div>
              <p>{review}</p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
