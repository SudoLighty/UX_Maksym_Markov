import React, { useEffect, useRef, useState } from 'react';
import './Modals.css';

interface RenameChatModalProps {
  isOpen: boolean;
  currentTitle: string;
  onClose: () => void;
  onSave: (newTitle: string) => void;
}

export const RenameChatModal: React.FC<RenameChatModalProps> = ({
  isOpen,
  currentTitle,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(currentTitle);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTitle(currentTitle);
    setError('');

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentTitle, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Chat title cannot be empty.');
      inputRef.current?.focus();
      return;
    }
    onSave(trimmed);
  };

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rename-dialog-title"
        aria-describedby="rename-dialog-desc"
        onSubmit={handleSubmit}
      >
        <h2 id="rename-dialog-title" className="modal-title">
          Rename chat
        </h2>
        <p id="rename-dialog-desc" className="modal-subtitle">
          Update the title shown in your chat list.
        </p>

        <label htmlFor="rename-chat-input" className="modal-field-label">
          Chat title
        </label>
        <input
          id="rename-chat-input"
          ref={inputRef}
          type="text"
          className="modal-input"
          value={title}
          maxLength={60}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
        />
        {error ? (
          <p className="modal-helper modal-helper--error" role="alert">
            {error}
          </p>
        ) : (
          <p className="modal-helper">
            Press Enter to save or Escape to cancel.
          </p>
        )}

        <div className="modal-actions">
          <button
            type="button"
            className="modal-btn modal-btn--secondary"
            onClick={onClose}
          >
            Cancel
          </button>
          <button type="submit" className="modal-btn modal-btn--primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
};
