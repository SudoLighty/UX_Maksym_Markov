import React, { useEffect, useRef } from 'react';
import { ChatMessage } from '../../types/chat';
import { ApplePreview } from './ApplePreview';
import './Conversation.css';

interface ConversationProps {
  messages: ChatMessage[];
  isSending: boolean;
  onToggleFavorite: (messageId: string) => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  messages,
  isSending,
  onToggleFavorite,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isSending]);

  if (messages.length === 0 && !isSending) {
    return (
      <section
        className="conversation conversation--empty"
        aria-label="Empty conversation"
      >
        <div className="conversation__empty-state">
          <h2 className="conversation__empty-title">Start a new chat</h2>
          <p className="conversation__empty-subtitle">
            Upload an image and describe what you need.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="conversation"
      aria-label="Conversation messages"
      aria-live="polite"
    >
      <ol className="conversation__list">
        {messages.map((message) => {
          if (message.role === 'user') {
            return (
              <li key={message.id} className="message-row message-row--user">
                <div
                  className="message-avatar message-avatar--user"
                  aria-label="User"
                >
                  MM
                </div>

                <article className="user-card">
                  <div className="user-card__header">
                    <p className="user-card__prompt">{message.text}</p>

                    {message.attachment && (
                      <div className="user-card__meta">
                        <span className="attachment-tag">
                          {message.attachment.name}
                        </span>
                        <button
                          type="button"
                          className={`favorite-toggle ${
                            message.isFavorite ? 'favorite-toggle--active' : ''
                          }`}
                          aria-pressed={Boolean(message.isFavorite)}
                          aria-label={
                            message.isFavorite
                              ? `Remove ${message.attachment.name} from favorites`
                              : `Add ${message.attachment.name} to favorites`
                          }
                          title={
                            message.isFavorite
                              ? 'Saved in Favorites'
                              : 'Save to Favorites'
                          }
                          onClick={() => onToggleFavorite(message.id)}
                        >
                          {message.isFavorite ? '★' : '☆'}
                        </button>
                      </div>
                    )}
                  </div>

                  {message.attachment && (
                    <ApplePreview attachment={message.attachment} />
                  )}
                </article>
              </li>
            );
          }

          return (
            <li
              key={message.id}
              className="message-row message-row--assistant"
            >
              <div
                className="message-avatar message-avatar--assistant"
                aria-label="Assistant"
              >
                Ai
              </div>
              <div className="assistant-pill">
                <p className="assistant-pill__text">{message.text}</p>
              </div>
            </li>
          );
        })}

        {isSending && (
          <li className="message-row message-row--assistant" aria-busy="true">
            <div
              className="message-avatar message-avatar--assistant"
              aria-label="Assistant"
            >
              Ai
            </div>
            <div className="assistant-pill assistant-pill--loading">
              <span className="typing-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="assistant-pill__loading-label">
                Analyzing image...
              </span>
            </div>
          </li>
        )}
      </ol>
      <div ref={bottomRef} />
    </section>
  );
};
