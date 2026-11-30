import { ArrowRight, BookOpen, Check, Quote } from 'lucide-react';
import { spotlightBook } from '../data/books';
import { BookCover } from './BookCover';
import { Reveal } from './Reveal';
import { formatPrice } from '../utils/currency';
export function Spotlight({ onAdd, onOpen }) {
    const book = spotlightBook;
    return (<section className="section spotlight" id="spotlight">
      <div className="container spotlight-grid">
        <Reveal className="spotlight-visual">
          <div className="spotlight-frame" aria-hidden="true"/>
          <button className="spotlight-cover" onClick={() => onOpen(book)} aria-label={`View ${book.title}`}>
            <BookCover book={book}/>
          </button>
          <div className="spotlight-stamp">
            <span>Book of</span>
            <span className="stamp-month">the month</span>
          </div>
        </Reveal>

        <Reveal className="spotlight-copy" delay={120}>
          <span className="eyebrow">November selection</span>
          <h2 className="section-title">{book.title}</h2>
          <p className="spotlight-author">
            by {book.author} · {book.pages} pages · {book.publisher}
          </p>

          <blockquote className="spotlight-quote">
            <Quote size={22}/>
            <p>
              &ldquo;A generous argument for attention as a moral practice. I finished it and immediately turned off
              my phone for an afternoon.&rdquo;
            </p>
            <cite>— The Marginalia Review</cite>
          </blockquote>

          <p className="spotlight-blurb">{book.blurb}</p>

          <ul className="spotlight-points">
            <li>
              <Check size={15}/> Cloth-bound hardcover with gold foil
            </li>
            <li>
              <Check size={15}/> Includes a letterpress reading card
            </li>
            <li>
              <Check size={15}/> Signed bookplate while stock lasts
            </li>
          </ul>

          <div className="spotlight-buy">
            <span className="spotlight-price">
              {formatPrice(book.price)} <small>hardcover</small>
            </span>
            <button className="btn btn-gold" onClick={() => onAdd(book)}>
              <BookOpen size={16}/> Add to bag
            </button>
            <button className="link-btn" onClick={() => onOpen(book)}>
              Read more <ArrowRight size={14}/>
            </button>
          </div>
        </Reveal>
      </div>
    </section>);
}
