import { useEffect, useState } from 'react';
import { ArrowRight, Check, Lock, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { getBook, priceFor } from '../data/books';
import { BookCover } from './BookCover';
import { formatPrice } from '../utils/currency';
export function CartDrawer({ open, onClose, cart }) {
  const [step, setStep] = useState('bag');
  const [orderId, setOrderId] = useState('');
  useEffect(() => {
    if (open)
      setStep('bag');
  }, [open]);
  const remaining = Math.max(0, cart.freeShippingAt - cart.subtotal);
  const progress = Math.min(100, (cart.subtotal / cart.freeShippingAt) * 100);
  const placeOrder = (event) => {
    event.preventDefault();
    setOrderId(`FL-${Math.floor(100000 + Math.random() * 900000)}`);
    cart.clear();
    setStep('done');
  };
  return (<>
    <div className={`drawer-backdrop ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />
    <aside className={`drawer ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden={!open}>
      <header className="drawer-head">
        <div>
          <span className="eyebrow">{step === 'checkout' ? 'Secure checkout' : step === 'done' ? 'Order placed' : 'Your bag'}</span>
          <h2>
            {step === 'done' ? 'Thank you' : step === 'checkout' ? 'Checkout' : `${cart.count} ${cart.count === 1 ? 'book' : 'books'}`}
          </h2>
        </div>
        <button className="drawer-close" onClick={onClose} aria-label="Close bag">
          <X size={18} />
        </button>
      </header>

      {step === 'bag' && (<>
        <div className="drawer-body">
          {cart.lines.length === 0 ? (<div className="cart-empty">
            <span className="cart-empty-icon">
              <ShoppingBag size={26} strokeWidth={1.4} />
            </span>
            <h3>Your bag is empty</h3>
            <p>Every good story starts somewhere. Pick a shelf and we&rsquo;ll take it from there.</p>
            <button className="btn btn-gold" onClick={onClose}>
              Browse the collection
            </button>
          </div>) : (<>
            <div className="ship-progress">
              <div className="ship-progress-copy">
                <Truck size={15} />
                {remaining > 0 ? (<span>
                  You&rsquo;re <strong>{formatPrice(remaining)}</strong> away from free shipping
                </span>) : (<span>
                  <strong>Free shipping</strong> unlocked — nice one.
                </span>)}
              </div>
              <div className="ship-bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart-lines">
              {cart.lines.map((line) => {
                const book = getBook(line.bookId);
                if (!book)
                  return null;
                const unit = priceFor(book, line.format);
                return (<li key={`${line.bookId}-${line.format}`} className="cart-line">
                  <div className="cart-thumb">
                    <BookCover book={book} />
                  </div>
                  <div className="cart-line-info">
                    <h4>{book.title}</h4>
                    <p>
                      {book.author} · {line.format}
                    </p>
                    <div className="cart-line-controls">
                      <div className="qty">
                        <button onClick={() => cart.setQty(line.bookId, line.format, line.qty - 1)} aria-label={`Decrease quantity of ${book.title}`}>
                          <Minus size={13} />
                        </button>
                        <span>{line.qty}</span>
                        <button onClick={() => cart.setQty(line.bookId, line.format, line.qty + 1)} aria-label={`Increase quantity of ${book.title}`}>
                          <Plus size={13} />
                        </button>
                      </div>
                      <button className="remove-line" onClick={() => cart.remove(line.bookId, line.format)} aria-label={`Remove ${book.title}`}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <span className="cart-line-total">{formatPrice(unit * line.qty)}</span>
                </li>);
              })}
            </ul>
          </>)}
        </div>

        {cart.lines.length > 0 && (<footer className="drawer-foot">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cart.subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{cart.shipping === 0 ? 'Free' : `$${cart.shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span className="total">{formatPrice(cart.total)}</span>
          </div>
          <button className="btn btn-gold checkout-btn" onClick={() => setStep('checkout')}>
            Continue to checkout <ArrowRight size={16} />
          </button>
          <p className="secure-note">
            <Lock size={12} /> Encrypted checkout · 30-day returns
          </p>
        </footer>)}
      </>)}

      {step === 'checkout' && (<form className="drawer-body checkout-form" onSubmit={placeOrder}>
        <button type="button" className="back-link" onClick={() => setStep('bag')}>
          ← Back to bag
        </button>

        <fieldset>
          <legend>Delivery details</legend>
          <label>
            Full name
            <input type="text" name="name" required placeholder="Ada Pemberton" autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" name="email" required placeholder="ada@example.com" autoComplete="email" />
          </label>
          <label>
            Address
            <input type="text" name="address" required placeholder="14 Harbour Lane" autoComplete="street-address" />
          </label>
          <div className="form-row">
            <label>
              City
              <input type="text" name="city" required placeholder="Portland" autoComplete="address-level2" />
            </label>
            <label>
              Postcode
              <input type="text" name="postcode" required placeholder="97205" autoComplete="postal-code" />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Payment</legend>
          <label>
            Card number
            <input type="text" name="card" required inputMode="numeric" placeholder="4242 4242 4242 4242" autoComplete="cc-number" pattern="[\d ]{12,23}" />
          </label>
          <div className="form-row">
            <label>
              Expiry
              <input type="text" name="expiry" required placeholder="09 / 29" autoComplete="cc-exp" />
            </label>
            <label>
              CVC
              <input type="text" name="cvc" required placeholder="123" autoComplete="cc-csc" pattern="\d{3,4}" />
            </label>
          </div>
          <p className="demo-note">Demo store — no payment is processed and no card details are stored.</p>
        </fieldset>

        <div className="checkout-summary">
          <span>{cart.count} books</span>
          <strong>{formatPrice(cart.total)}</strong>
        </div>

        <button type="submit" className="btn btn-gold checkout-btn">
          Place order · {formatPrice(cart.total)}
        </button>
        <p className="secure-note">
          <Lock size={12} /> This is a demo checkout
        </p>
      </form>)}

      {step === 'done' && (<div className="drawer-body order-done">
        <span className="order-check">
          <Check size={26} />
        </span>
        <h3>Order confirmed</h3>
        <p>
          Thank you. Your books are being wrapped by hand and will ship within one working day. A confirmation is
          on its way to your inbox.
        </p>
        <div className="order-ref">
          <span>Order reference</span>
          <strong>{orderId}</strong>
        </div>
        <div className="order-detail">
          <Truck size={16} />
          <span>Estimated delivery: 2–4 working days</span>
        </div>
        <button className="btn btn-gold" onClick={onClose}>
          Continue browsing
        </button>
      </div>)}
    </aside>
  </>);
}
