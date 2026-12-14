import React from 'react';
import { ChatMessage, ChatSession } from '../../types/chat';
import { ApplePreview } from '../Conversation/ApplePreview';
import './ImageGalleryView.css';

interface GalleryItem {
  chatId: string;
  chatTitle: string;
  message: ChatMessage;
}

interface ImageGalleryViewProps {
  mode: 'images' | 'favorites';
  chats: ChatSession[];
  onOpenChat: (chatId: string) => void;
  onToggleFavorite: (chatId: string, messageId: string) => void;
}

export const ImageGalleryView: React.FC<ImageGalleryViewProps> = ({
  mode,
  chats,
  onOpenChat,
  onToggleFavorite,
}) => {
  const items: GalleryItem[] = [];

  for (const chat of chats) {
    for (const message of chat.messages) {
      if (!message.attachment) continue;
      if (mode === 'favorites' && !message.isFavorite) continue;
      items.push({
        chatId: chat.id,
        chatTitle: chat.title,
        message,
      });
    }
  }

  if (items.length === 0) {
    return (
      <section className="gallery gallery--empty" aria-label={mode === 'favorites' ? 'Favorite images' : 'My images'}>
        <div className="gallery__empty-state">
          <h2 className="gallery__empty-title">
            {mode === 'favorites' ? 'No favorite images yet' : 'No images uploaded yet'}
          </h2>
          <p className="gallery__empty-subtitle">
            {mode === 'favorites'
              ? 'Click the star icon on any image message in a chat to save it here.'
              : 'Upload an image in any chat to see it collected in your library.'}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="gallery"
      aria-label={mode === 'favorites' ? 'Favorite images' : 'My images'}
    >
      <div className="gallery__grid">
        {items.map(({ chatId, chatTitle, message }) => (
          <article key={`${chatId}-${message.id}`} className="gallery-card">
            {message.attachment && (
              <ApplePreview attachment={message.attachment} />
            )}
            <div className="gallery-card__body">
              <div className="gallery-card__row">
                <span className="attachment-tag">
                  {message.attachment?.name}
                </span>
                <button
                  type="button"
                  className={`favorite-toggle ${
                    message.isFavorite ? 'favorite-toggle--active' : ''
                  }`}
                  aria-pressed={Boolean(message.isFavorite)}
                  aria-label={
                    message.isFavorite
                      ? 'Remove from favorites'
                      : 'Add to favorites'
                  }
                  onClick={() => onToggleFavorite(chatId, message.id)}
                >
                  {message.isFavorite ? '★' : '☆'}
                </button>
              </div>
              <p className="gallery-card__prompt">{message.text}</p>
              <div className="gallery-card__footer">
                <span className="gallery-card__chat-name">{chatTitle}</span>
                <button
                  type="button"
                  className="gallery-card__open-btn"
                  onClick={() => onOpenChat(chatId)}
                >
                  Open chat →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
