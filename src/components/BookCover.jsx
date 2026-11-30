function Art({ art, accent, initial }) {
    const stroke = { fill: 'none', stroke: accent, strokeWidth: 0.7 };
    if (art === 'orbit') {
        return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
        <g opacity="0.6">
          <circle cx="50" cy="80" r="10" {...stroke}/>
          <circle cx="50" cy="80" r="19" {...stroke}/>
          <circle cx="50" cy="80" r="28" {...stroke}/>
          <circle cx="50" cy="80" r="37" {...stroke} strokeOpacity="0.4"/>
        </g>
        <circle cx="69" cy="60" r="2.6" fill={accent} opacity="0.9"/>
        <circle cx="78" cy="80" r="1.5" fill={accent}/>
        <circle cx="31" cy="66" r="1" fill={accent} opacity="0.8"/>
      </svg>);
    }
    if (art === 'grid') {
        const dots = [];
        for (let row = 0; row < 14; row++) {
            for (let col = 0; col < 9; col++) {
                dots.push(<circle key={`${row}-${col}`} cx={10 + col * 10} cy={20 + row * 9} r="0.85" fill={accent}/>);
            }
        }
        return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
        <g opacity="0.5">{dots}</g>
        <rect x="8" y="60" width="84" height="0.8" fill={accent} opacity="0.7"/>
        <rect x="8" y="108" width="84" height="0.8" fill={accent} opacity="0.7"/>
      </svg>);
    }
    if (art === 'wave') {
        const lines = Array.from({ length: 9 }, (_, i) => {
            const y = 32 + i * 11;
            return (<path key={i} d={`M-5 ${y} C 18 ${y - 7}, 34 ${y + 7}, 52 ${y} S 84 ${y - 6}, 105 ${y - 2}`} {...stroke} strokeOpacity={0.28 + i * 0.045}/>);
        });
        return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
        <g>{lines}</g>
      </svg>);
    }
    if (art === 'sun') {
        return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
        <circle cx="50" cy="72" r="21" fill={accent} opacity="0.22"/>
        <circle cx="50" cy="72" r="21" {...stroke} strokeOpacity="0.55"/>
        <circle cx="50" cy="72" r="12" fill={accent} opacity="0.4"/>
        {Array.from({ length: 24 }).map((_, i) => {
                const a = (i / 24) * Math.PI * 2;
                const x1 = 50 + Math.cos(a) * 25;
                const y1 = 72 + Math.sin(a) * 25;
                const x2 = 50 + Math.cos(a) * 31;
                const y2 = 72 + Math.sin(a) * 31;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} {...stroke} strokeOpacity="0.5"/>;
            })}
        <rect x="0" y="106" width="100" height="0.8" fill={accent} opacity="0.6"/>
      </svg>);
    }
    if (art === 'arch') {
        return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
        <path d="M22 150 V92 a28 28 0 0 1 56 0 V150" {...stroke} strokeOpacity="0.55"/>
        <path d="M32 150 V96 a18 18 0 0 1 36 0 V150" {...stroke} strokeOpacity="0.38"/>
        <path d="M42 150 V100 a8 8 0 0 1 16 0 V150" {...stroke} strokeOpacity="0.28"/>
        <circle cx="50" cy="118" r="2" fill={accent} opacity="0.8"/>
      </svg>);
    }
    if (art === 'rings') {
        return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
        <g opacity="0.65">
          <ellipse cx="50" cy="78" rx="40" ry="13" {...stroke} transform="rotate(-22 50 78)"/>
          <ellipse cx="50" cy="78" rx="28" ry="9" {...stroke} transform="rotate(-22 50 78)" strokeOpacity="0.6"/>
          <ellipse cx="50" cy="78" rx="18" ry="6" {...stroke} transform="rotate(-22 50 78)" strokeOpacity="0.4"/>
        </g>
        <circle cx="50" cy="78" r="7" fill={accent} opacity="0.9"/>
        <circle cx="80" cy="60" r="2" fill={accent}/>
        <circle cx="24" cy="96" r="1.4" fill={accent} opacity="0.7"/>
      </svg>);
    }
    return (<svg className="cover-art" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true">
      <text x="50" y="128" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="120" fill={accent} opacity="0.24">
        {initial}
      </text>
    </svg>);
}
export function BookCover({ book, className = '' }) {
    return (<div className={`cover ${className}`} style={{ background: book.palette.bg, color: book.palette.ink }}>
      <Art art={book.art} accent={book.palette.accent} initial={book.title.charAt(0)}/>
      <div className="cover-type">
        <span className="cover-kicker">{book.category}</span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </div>
      <span className="cover-spine" aria-hidden="true"/>
      <span className="cover-gloss" aria-hidden="true"/>
    </div>);
}
