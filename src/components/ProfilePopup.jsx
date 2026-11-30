
import {
  UserRound,
  Package,
  CreditCard,
  Settings,
  LogOut,
  X,
  ChevronRight
} from 'lucide-react';

import './ProfilePopup.css';

function ProfilePopup({ open, onClose, user }) {
  if (!open) return null;

  const profile = user || {
    name: 'Book Lover',
    email: 'reader@example.com',
    initials: 'BL'
  };

  const menuItems = [
    { label: 'My Account', icon: UserRound },
    { label: 'My Orders', icon: Package },
    { label: 'Payment History', icon: CreditCard },
    { label: 'Account Settings', icon: Settings }
  ];

  return (
    <div
      className="profile-overlay"
      onClick={onClose}
    >
      <aside
        className="profile-popup"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="User profile"
      >
        {/* Header */}
        <div className="profile-popup-header">
          <div>
            <span className="profile-label">
              YOUR ACCOUNT
            </span>

            <h2>My Profile</h2>
          </div>

          <button
            className="profile-close"
            onClick={onClose}
            aria-label="Close profile"
          >
            <X size={19} />
          </button>
        </div>

        {/* User Information */}
        <div className="profile-user-info">
          <div className="profile-avatar">
            {profile.initials}
          </div>

          <div className="profile-user-details">
            <h3>{profile.name}</h3>
            <p>{profile.email}</p>

            <span className="profile-member-tag">
              FOLIO READER
            </span>
          </div>
        </div>

        <div className="profile-divider" />

        {/* Profile Menu */}
        <div className="profile-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                className="profile-menu-item"
                key={item.label}
              >
                <span className="profile-menu-icon">
                  <Icon size={19} strokeWidth={1.6} />
                </span>

                <span>{item.label}</span>

                <ChevronRight
                  className="profile-chevron"
                  size={17}
                />
              </button>
            );
          })}
        </div>

        <div className="profile-divider" />

        {/* Logout */}
        <button
          type="button"
          className="profile-logout"
        >
          <LogOut size={19} />
          <span>Sign Out</span>
        </button>

        {/* Footer */}
        <p className="profile-footer">
          YOUR NEXT CHAPTER STARTS HERE.
        </p>
      </aside>
    </div>
  );
}

export default ProfilePopup;
