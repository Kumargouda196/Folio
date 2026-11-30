import { Play, Rss, Send } from 'lucide-react';
const columns = [
    {
        title: 'Shop',
        links: ['New arrivals', 'Bestsellers', 'Signed editions', 'Gift cards'],
    },
    {
        title: 'The shop',
        links: ['Our story', 'Booksellers', 'Events', 'The Folio Club'],
    },
    {
        title: 'Help',
        links: ['Shipping', 'Returns', 'Contact', 'FAQ'],
    },
];
export function Footer() {
    return (<footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top">
              <span className="brand-mark" aria-hidden="true">
                F
              </span>
              <span className="brand-word">
                Folio<span className="brand-dot">.</span>
              </span>
            </a>
            <p>
              An independent bookshop for people who still believe a well-made book is the best technology we have.
            </p>
            <div className="socials">
              <a href="#top" aria-label="Journal RSS">
                <Rss size={16}/>
              </a>
              <a href="#top" aria-label="Newsletter">
                <Send size={16}/>
              </a>
              <a href="#top" aria-label="Author talks">
                <Play size={16}/>
              </a>
            </div>
          </div>

          {columns.map((column) => (<div key={column.title} className="footer-col">
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (<li key={link}>
                    <a href="#top">{link}</a>
                  </li>))}
              </ul>
            </div>))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Folio Bookshop. Made for readers, everywhere.</p>
          <div className="footer-legal">
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>);
}
