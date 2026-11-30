import { Star } from 'lucide-react';
import { Reveal } from './Reveal';
const reviews = [
    {
        quote: 'The only shop where I have ordered "whatever you loved this month" and been thrilled three times running. The packaging alone is worth it.',
        name: 'Ada Pemberton',
        role: 'Member since 2019',
        initials: 'AP',
    },
    {
        quote: 'My shelves have doubled and my screen time has halved. Folio keeps recommending things I did not know I needed.',
        name: 'Jonah Reyes',
        role: 'Book club regular',
        initials: 'JR',
    },
    {
        quote: 'I bought the signed poetry edition as a gift and ended up keeping it. The reading card is now pinned above my desk.',
        name: 'Sofia Lind',
        role: 'Gift buyer',
        initials: 'SL',
    },
];
export function Testimonials() {
    return (<section className="section testimonials">
      <div className="container">
        <Reveal className="section-head centered">
          <div>
            <span className="eyebrow">Reader notes</span>
            <h2 className="section-title">
              Kept on the <em className="serif-italic">nightstand</em>
            </h2>
          </div>
        </Reveal>

        <div className="review-grid">
          {reviews.map((review, index) => (<Reveal key={review.name} delay={index * 100}>
              <figure className="review-card">
                <div className="stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, star) => (<Star key={star} size={13} fill="currentColor" strokeWidth={0}/>))}
                </div>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <span className="avatar">{review.initials}</span>
                  <span>
                    <strong>{review.name}</strong>
                    <small>{review.role}</small>
                  </span>
                </figcaption>
              </figure>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
