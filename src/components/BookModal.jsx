import { useState } from 'react';
import { Minus, Plus, ShieldCheck, Star, Truck, X } from 'lucide-react';
import { priceFor } from '../data/books';
import { BookCover } from './BookCover';
import { formatPrice } from '../utils/currency';
const formats = ['Hardcover', 'Paperback', 'eBook'];
function ModalContent({ book, onClose, onAdd, }) {
    const [format, setFormat] = useState('Hardcover');
    const [qty, setQty] = useState(1);
    const price = priceFor(book, format);
    return (<div className="modal" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
      <button className="modal-close" onClick={onClose} aria-label="Close">
        <X size={18}/>
      </button>

      <div className="modal-cover-side">
        <div className="modal-cover-wrap">
          <BookCover book={book}/>
        </div>
        <p className="modal-cover-note">
          <ShieldCheck size={14}/> Ships in recycled, plastic-free packaging
        </p>
      </div>

      <div className="modal-body">
        <span className="eyebrow">{book.category}</span>
        <h2 id="book-modal-title">{book.title}</h2>
        <p className="modal-author">by {book.author}</p>

        <div className="modal-rating">
          <span className="stars">
            {Array.from({ length: 5 }).map((_, index) => (<Star key={index} size={13} fill={index < Math.round(book.rating) ? 'currentColor' : 'none'} strokeWidth={index < Math.round(book.rating) ? 0 : 1.4}/>))}
          </span>
          <strong>{book.rating.toFixed(1)}</strong>
          <span>{book.reviews.toLocaleString()} reader reviews</span>
        </div>

        <p className="modal-blurb">{book.blurb}</p>

        <div className="tag-row">
          {book.tags.map((tag) => (<span key={tag} className="tag">
              {tag}
            </span>))}
        </div>

        <div className="modal-options">
          <span className="option-label">Format</span>
          <div className="format-row">
            {formats.map((item) => (<button key={item} className={`format-chip ${format === item ? 'is-active' : ''}`} onClick={() => setFormat(item)}>
                <span>{item}</span>
                <small>{formatPrice(priceFor(book, item))}</small>
              </button>))}
          </div>
        </div>

        <div className="modal-buy">
          <div className="qty" aria-label="Quantity">
            <button onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">
              <Minus size={14}/>
            </button>
            <span>{qty}</span>
            <button onClick={() => setQty((value) => Math.min(9, value + 1))} aria-label="Increase quantity">
              <Plus size={14}/>
            </button>
          </div>
          <button className="btn btn-gold modal-add" onClick={() => onAdd(book, format, qty)}>
            Add to bag — Add to bag — {formatPrice(price * qty)}
          </button>
        </div>

        <p className="modal-ship">
          <Truck size={14}/> Free shipping over $40 · arrives in 2–4 working days
        </p>

        <dl className="modal-specs">
          <div>
            <dt>Pages</dt>
            <dd>{book.pages}</dd>
          </div>
          <div>
            <dt>Published</dt>
            <dd>{book.year}</dd>
          </div>
          <div>
            <dt>Publisher</dt>
            <dd>{book.publisher}</dd>
          </div>
          <div>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </div>
        </dl>
      </div>
    </div>);
}
export function BookModal({ book, onClose, onAdd, }) {
    if (!book)
        return null;
    return (<div className="modal-backdrop" onClick={onClose}>
      <div onClick={(event) => event.stopPropagation()} className="modal-shell">
        <ModalContent key={book.id} book={book} onClose={onClose} onAdd={onAdd}/>
      </div>
    </div>);
}
