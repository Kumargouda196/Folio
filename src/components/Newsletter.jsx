import { useState } from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { Reveal } from './Reveal';
export function Newsletter() {
    const [email, setEmail] = useState('');
    const [joined, setJoined] = useState(false);
    const submit = (event) => {
        event.preventDefault();
        if (!email.includes('@'))
            return;
        setJoined(true);
    };
    return (<section className="section club" id="club">
      <div className="container">
        <Reveal>
          <div className="club-panel">
            <div className="club-glow" aria-hidden="true"/>
            <span className="eyebrow">The Folio Club</span>
            <h2 className="section-title">
              One good book,
              <br />
              <em className="serif-italic">every month.</em>
            </h2>
            <p className="club-lede">
              Join 6,000 readers for a bookseller&rsquo;s pick, a letterpress reading card and a live author call.
              No algorithms, no doomscrolling — just a parcel you look forward to.
            </p>

            {joined ? (<div className="club-success" role="status">
                <span className="success-icon">
                  <Check size={16}/>
                </span>
                <div>
                  <strong>You&rsquo;re on the list.</strong>
                  <p>Look out for a welcome note from our booksellers within the hour.</p>
                </div>
              </div>) : (<form className="club-form" onSubmit={submit}>
                <label className="club-field">
                  <Mail size={17} strokeWidth={1.7}/>
                  <input type="email" required placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Email address"/>
                </label>
                <button type="submit" className="btn btn-gold">
                  Join the club <ArrowRight size={16}/>
                </button>
              </form>)}

            <div className="club-meta">
              <span>Free to join</span>
              <span>Cancel anytime</span>
              <span>Members save 10%</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>);
}
