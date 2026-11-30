
import './AnnouncementBar.css';

const messages = [
  'PICKED BY BOOKSELLERS',
  'SIGNED FIRST EDITIONS',
  'PLASTIC-FREE PACKAGING',
  'INDEPENDENT SINCE 2014',
  '30-DAY RETURNS',
];

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-track">
        {[1, 2].map((group) => (
          <div className="announcement-group" key={group}>
            {messages.map((message, index) => (
              <div className="announcement-item" key={index}>
                <span>{message}</span>
                <span className="announcement-dot" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
