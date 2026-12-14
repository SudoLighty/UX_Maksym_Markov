import React, { useEffect, useRef, useState } from 'react';
import dashedDivider from '../../assets/dashed-divider.svg';
import './Topbar.css';

interface TopbarProps {
  title: string;
  canManageChat: boolean;
  onOpenMobileMenu: () => void;
  onRequestRename: () => void;
  onRequestDelete: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  title,
  canManageChat,
  onOpenMobileMenu,
  onRequestRename,
  onRequestDelete,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="topbar__left">
          <button
            type="button"
            className="topbar__hamburger"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
          >
            <span aria-hidden="true">☰</span>
          </button>

          <div className="topbar__title-wrap">
            <span className="topbar__bullet" aria-hidden="true">
              •
            </span>
            {canManageChat ? (
              <button
                type="button"
                className="topbar__title-btn"
                onClick={onRequestRename}
                title="Click to rename chat"
              >
                {title}
              </button>
            ) : (
              <h1 className="topbar__title-text">{title}</h1>
            )}
          </div>
        </div>

        {canManageChat && (
          <div className="topbar__menu-wrap" ref={menuContainerRef}>
            <button
              type="button"
              className={`topbar__more-btn ${
                menuOpen ? 'topbar__more-btn--open' : ''
              }`}
              aria-label="Chat options"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span aria-hidden="true">···</span>
            </button>

            {menuOpen && (
              <div className="topbar__menu" role="menu" aria-label="Chat actions">
                <button
                  type="button"
                  role="menuitem"
                  className="topbar__menu-item"
                  onClick={() => {
                    setMenuOpen(false);
                    onRequestRename();
                  }}
                >
                  Rename chat
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="topbar__menu-item topbar__menu-item--danger"
                  onClick={() => {
                    setMenuOpen(false);
                    onRequestDelete();
                  }}
                >
                  Delete chat
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="topbar__divider" aria-hidden="true">
        <img src={dashedDivider} alt="" className="topbar__divider-img" />
      </div>
    </header>
  );
};
