import { ArrowUpRight } from 'lucide-react';
import { books, categories } from '../data/books';
import { Reveal } from './Reveal';
const paletteByCategory = {
    Fiction: { bg: '#1b2a24', ink: '#f1e8d6', accent: '#d9b672' },
    Design: { bg: '#e6e2d6', ink: '#141414', accent: '#b9512c' },
    Philosophy: { bg: '#252456', ink: '#f2ecff', accent: '#ff9ec4' },
    Poetry: { bg: '#c8552f', ink: '#f7e9d4', accent: '#f2c98a' },
    'Sci-Fi': { bg: '#0c1116', ink: '#e6f4f7', accent: '#5fd0d8' },
    Business: { bg: '#d9a53a', ink: '#1c1710', accent: '#f6ecd2' },
};
const descriptions = {
    Fiction: 'Novels that rearrange the furniture of your head.',
    Design: 'Objects, rooms and the quiet politics of making.',
    Philosophy: 'Slow arguments for a fast century.',
    Poetry: 'Small books you will underline twice.',
    'Sci-Fi': 'Other worlds, very human problems.',
    Business: 'Practical shelves for people who build things.',
};
export function Categories({ onPick }) {
    return (<section className="section collections" id="collections">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Browse by shelf</span>
            <h2 className="section-title">
              Find your <em className="serif-italic">corner</em>
            </h2>
          </div>
          <p className="section-sub">
            Six shelves, each read by one of our booksellers. Pick a mood and we will do the rest.
          </p>
        </Reveal>

        <div className="category-grid">
          {categories.map((category, index) => {
            const palette = paletteByCategory[category];
            const count = books.filter((book) => book.category === category).length;
            return (<Reveal key={category} delay={index * 70}>
                <button className="category-tile" style={{ background: palette.bg, color: palette.ink }} onClick={() => onPick(category)}>
                  <span className="tile-index">0{index + 1}</span>
                  <span className="tile-body">
                    <span className="tile-name">{category}</span>
                    <span className="tile-desc">{descriptions[category]}</span>
                  </span>
                  <span className="tile-foot">
                    <span>
                      {count} {count === 1 ? 'title' : 'titles'}
                    </span>
                    <span className="tile-arrow">
                      <ArrowUpRight size={16}/>
                    </span>
                  </span>
                  <span className="tile-glow" style={{ background: palette.accent }} aria-hidden="true"/>
                </button>
              </Reveal>);
        })}
        </div>
      </div>
    </section>);
}
