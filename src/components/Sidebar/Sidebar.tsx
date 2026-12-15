import React from 'react';
import { ActiveView, ChatSession } from '../../types/chat';
import iconImages from '../../assets/icon-images.svg';
import iconFavorites from '../../assets/icon-favorites.svg';
import iconChatActive from '../../assets/icon-chat-active.svg';
import iconChat from '../../assets/icon-chat.svg';
import './Sidebar.css';

interface SidebarProps {
  chats: ChatSession[];
  activeChatId: string | null;
  activeView: ActiveView;
  tokensLeft: number;
  onRefillTokens: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onSelectView: (view: ActiveView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  chats,
  activeChatId,
  activeView,
  tokensLeft,
  onRefillTokens,
  isOpenMobile,
  onCloseMobile,
  onNewChat,
  onSelectChat,
  onSelectView,
}) => {
  const todayChats = chats.filter((c) => c.group === 'TODAY');
  const yesterdayChats = chats.filter((c) => c.group === 'YESTERDAY');

  const handleSelectChat = (chatId: string) => {
    onSelectChat(chatId);
    onCloseMobile();
  };

  const handleSelectView = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const handleNewChat = () => {
    onNewChat();
    onCloseMobile();
  };

  return (
    <>
      {isOpenMobile && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`sidebar ${isOpenMobile ? 'sidebar--open' : ''}`}
        aria-label="Workspace navigation"
      >
        <div className="sidebar__top">
          <button
            type="button"
            className="sidebar__new-chat"
            onClick={handleNewChat}
          >
            <span className="sidebar__new-chat-plus" aria-hidden="true">
              ＋
            </span>
            <span className="sidebar__new-chat-label">New Chat</span>
          </button>

          <nav className="sidebar__primary-nav" aria-label="Library views">
            <button
              type="button"
              className={`sidebar__nav-item ${
                activeView === 'images' ? 'sidebar__nav-item--active' : ''
              }`}
              aria-current={activeView === 'images' ? 'page' : undefined}
              onClick={() => handleSelectView('images')}
            >
              <img
                src={iconImages}
                alt=""
                width={16}
                height={16}
                className="sidebar__nav-icon"
              />
              <span>My images</span>
            </button>

            <button
              type="button"
              className={`sidebar__nav-item ${
                activeView === 'favorites' ? 'sidebar__nav-item--active' : ''
              }`}
              aria-current={activeView === 'favorites' ? 'page' : undefined}
              onClick={() => handleSelectView('favorites')}
            >
              <img
                src={iconFavorites}
                alt=""
                width={16}
                height={16}
                className="sidebar__nav-icon"
              />
              <span>Favorites</span>
            </button>
          </nav>

          <nav className="sidebar__history" aria-label="Chat history">
            {todayChats.length > 0 && (
              <div className="sidebar__group">
                <h2 className="sidebar__group-title">TODAY</h2>
                <ul className="sidebar__chat-list">
                  {todayChats.map((chat) => {
                    const isActive =
                      activeView === 'chat' && chat.id === activeChatId;
                    return (
                      <li key={chat.id}>
                        <button
                          type="button"
                          className={`sidebar__chat-item ${
                            isActive ? 'sidebar__chat-item--active' : ''
                          }`}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => handleSelectChat(chat.id)}
                        >
                          <img
                            src={isActive ? iconChatActive : iconChat}
                            alt=""
                            width={13}
                            height={13}
                            className="sidebar__chat-icon"
                          />
                          <span className="sidebar__chat-title">
                            {chat.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {yesterdayChats.length > 0 && (
              <div className="sidebar__group">
                <h2 className="sidebar__group-title">YESTERDAY</h2>
                <ul className="sidebar__chat-list">
                  {yesterdayChats.map((chat) => {
                    const isActive =
                      activeView === 'chat' && chat.id === activeChatId;
                    return (
                      <li key={chat.id}>
                        <button
                          type="button"
                          className={`sidebar__chat-item ${
                            isActive ? 'sidebar__chat-item--active' : ''
                          }`}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => handleSelectChat(chat.id)}
                        >
                          <img
                            src={isActive ? iconChatActive : iconChat}
                            alt=""
                            width={13}
                            height={13}
                            className="sidebar__chat-icon"
                          />
                          <span className="sidebar__chat-title">
                            {chat.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </nav>
        </div>

        <footer className="sidebar__footer">
          <div className="sidebar__divider" aria-hidden="true" />
          <div className="sidebar__account">
            <div className="sidebar__avatar" aria-hidden="true">
              MM
            </div>
            <div className="sidebar__account-info">
              <div className="sidebar__account-name">Maksym Markov</div>
              <div className="sidebar__account-space">Personal space</div>
            </div>
          </div>

          <div className="sidebar__tokens">
            <div className="sidebar__tokens-row">
              <span className="sidebar__tokens-label">Tokens left</span>
              <span
                className={`sidebar__tokens-value ${
                  tokensLeft === 0
                    ? 'sidebar__tokens-value--empty'
                    : tokensLeft <= 12
                      ? 'sidebar__tokens-value--low'
                      : ''
                }`}
              >
                {tokensLeft}%
              </span>
            </div>
            <div
              className="sidebar__tokens-track"
              role="progressbar"
              aria-label="Tokens remaining"
              aria-valuenow={tokensLeft}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`sidebar__tokens-fill ${
                  tokensLeft <= 12 ? 'sidebar__tokens-fill--low' : ''
                }`}
                style={{ width: `${Math.max(0, Math.min(100, tokensLeft))}%` }}
              />
            </div>
            {tokensLeft === 0 && (
              <button
                type="button"
                className="sidebar__refill-btn"
                onClick={onRefillTokens}
              >
                Refill demo tokens (12%)
              </button>
            )}
          </div>
        </footer>
      </aside>
    </>
  );
};
