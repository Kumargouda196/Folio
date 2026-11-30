
import {
  ArrowDown,
  ArrowRight,
  Sparkles,
  Star
} from 'lucide-react';

import { HeroBookDeck } from './HeroBookDeck';

export function Hero({ onOpen }) {
  return (
    <section className="hero" id="top">

      <div className="hero-bg" aria-hidden="true" />

      <div className="container hero-grid">

        {/* Left Side - Hero Content */}
        <div className="hero-copy">

          <span className="eyebrow">
            <Sparkles size={14} strokeWidth={1.6} />
            An independent bookshop · Est. 2014
          </span>

          <h1>
            Every shelf
            <br />
            holds a <em>door.</em>
          </h1>

          <p className="lede">
            Handpicked fiction, art books and quiet philosophy —
            pressed into cloth-bound editions you will want to
            keep long after the last page.
          </p>

          <div className="hero-cta">

            <a className="btn btn-gold" href="#shop">
              Browse the collection
              <ArrowRight size={16} />
            </a>

            <a className="btn btn-ghost" href="#spotlight">
              Book of the month
            </a>

          </div>

          <dl className="hero-stats">

            <div>
              <dt>Readers served</dt>
              <dd>12,400+</dd>
            </div>

            <div>
              <dt>Titles curated</dt>
              <dd>340</dd>
            </div>

            <div>
              <dt>Average rating</dt>
              <dd className="stat-rating">
                4.9
                <Star size={14} fill="currentColor" strokeWidth={0} />
              </dd>
            </div>

          </dl>
        </div>

        {/* Right Side - Fan Deck Books */}
        <div className="hero-stage">

          <div className="stage-glow" aria-hidden="true" />

          <HeroBookDeck onOpen={onOpen} />

        </div>

      </div>

      {/* Downward Scroll Arrow */}
      <div className="scroll-cue" aria-hidden="true">
        <ArrowDown size={14} />
      </div>

    </section>
  );
}
