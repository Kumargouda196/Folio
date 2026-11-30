
import { useEffect, useRef, useState } from 'react';
import { books } from '../data/books';
import { BookCover } from './BookCover';
import './HeroBookDeck.css';

export function HeroBookDeck({ onOpen }) {
  const cards = books.slice(0, 5);

  const [order, setOrder] = useState(() =>
    cards.map((book) => book.id)
  );
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState(null);
  const [lifting, setLifting] = useState(null);

  const swipe = useRef(null);
  const timers = useRef([]);

  const count = cards.length;
  const byId = new Map(cards.map((book) => [book.id, book]));
  const topBook = byId.get(order[0]);

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const reducedMotion = () => {
    return (
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ??
      false
    );
  };

  // Lift the clicked book, then move it to the top of the stack.
  const toTop = (id) => {
    if (!id || order[0] === id || lifting) return;

    if (reducedMotion()) {
      setOrder((current) => [
        id,
        ...current.filter((item) => item !== id),
      ]);
      return;
    }

    setLifting(id);

    const liftTimer = window.setTimeout(() => {
      setOrder((current) => [
        id,
        ...current.filter((item) => item !== id),
      ]);
    }, 230);

    const finishTimer = window.setTimeout(() => {
      setLifting(null);
    }, 560);

    timers.current.push(liftTimer, finishTimer);
  };

  const deal = (direction) => {
    if (lifting || count < 2) return;

    const nextId =
      direction === 1 ? order[1] : order[count - 1];

    toTop(nextId);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      deal(1);
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      deal(-1);
    }
  };

  return (
    <section
      className="fd fd--night"
      data-open={open ? 'true' : 'false'}
      aria-label="Featured book collection"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') {
          setOpen(true);
        }
      }}
      onPointerLeave={() => {
        setOpen(false);
        setOver(null);
      }}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          setOver(null);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        className="fd__hand"
        onPointerDown={(event) => {
          swipe.current = {
            x: event.clientX,
            time: event.timeStamp,
          };
        }}
        onPointerUp={(event) => {
          const start = swipe.current;
          swipe.current = null;

          if (!start || lifting) return;

          const distance = event.clientX - start.x;
          const elapsed = event.timeStamp - start.time;

          if (Math.abs(distance) > 40 && elapsed < 600) {
            deal(distance < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        {cards.map((book) => {
          const index = order.indexOf(book.id);
          if (index === -1) return null;

          const isTop = index === 0;
          const isHovered = over === book.id;
          const isLifting = lifting === book.id;

          // The top card sits to the right; deeper cards fan left.
          const fanPosition =
            count > 1 ? 0.5 - index / (count - 1) : 0;

          const fanX = fanPosition * 250;
          const fanY = Math.abs(fanPosition) * 35;
          const fanRotation =
            (index - (count - 1) / 2) * -7;

          return (
            <button
              key={book.id}
              type="button"
              className="fd__card"
              data-top={isTop ? 'true' : 'false'}
              data-over={isHovered ? 'true' : 'false'}
              data-lift={isLifting ? 'true' : 'false'}
              style={{
                '--i': index,
                '--fan-x': `${fanX}px`,
                '--fan-y': `${fanY}px`,
                '--fan-r': `${fanRotation}deg`,
                '--tint': book.palette?.accent || '#d8b672',
                zIndex: isLifting ? 100 : count - index,
              }}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') {
                  setOver(book.id);
                }
              }}
              onPointerLeave={() => {
                setOver((current) =>
                  current === book.id ? null : current
                );
              }}
              onFocus={() => setOver(book.id)}
              onClick={() => toTop(book.id)}
              aria-current={isTop ? 'true' : undefined}
              aria-label={
                isTop
                  ? `${book.title}. Currently on top.`
                  : `Bring ${book.title} to the top`
              }
              tabIndex={isTop ? 0 : -1}
            >
              <div className="fd__art">
                <BookCover book={book} />
              </div>
            </button>
          );
        })}
      </div>

      
    </section>
  );
}

export default HeroBookDeck;
