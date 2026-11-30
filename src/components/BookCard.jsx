
import { Eye, Plus, Star } from 'lucide-react';
import { BookCover } from './BookCover';
import { formatPrice } from '../utils/currency';
import { priceFor } from '../data/books';

export function BookCard({ book, onOpen, onAdd }) {
  const startingPrice = Math.min(
    priceFor(book, 'Hardcover'),
    priceFor(book, 'Paperback'),
    priceFor(book, 'eBook')
  );

  return (
    <article className="book-card">
      <div className="book-card-media">
        {book.badge && <span className="badge">{book.badge}</span>}

        <button
          className="cover-tilt"
          onClick={() => onOpen(book)}
          aria-label={`Quick view: ${book.title}`}
        >
          <BookCover book={book} />
        </button>

        <div className="card-actions">
          <button onClick={() => onOpen(book)}>
            <Eye size={14} /> Quick view
          </button>

          <button
            className="card-add"
            onClick={() => onAdd(book)}
            aria-label={`Add ${book.title} to bag`}
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      <div className="book-meta">
        <span className="book-cat">{book.category}</span>

        <h3>
          <button
            className="title-btn"
            onClick={() => onOpen(book)}
          >
            {book.title}
          </button>
        </h3>

        <p className="book-author">{book.author}</p>

        <div className="book-buy">
          <span className="price">
            From {formatPrice(startingPrice)}
          </span>

          <span className="rating">
            <Star
              size={12}
              fill="currentColor"
              strokeWidth={0}
            />
            {book.rating.toFixed(1)}

            <span className="reviews">
              ({book.reviews.toLocaleString()})
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
