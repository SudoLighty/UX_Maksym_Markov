import React, { useState } from 'react';
import { ImageAttachment } from '../../types/chat';
import appleSmallSvg from '../../assets/apple-small.svg';
import './Composer.css';

interface ComposerProps {
  prompt: string;
  attachment: ImageAttachment | null;
  isSending: boolean;
  onPromptChange: (value: string) => void;
  onOpenFileChooser: () => void;
  onRemoveAttachment: () => void;
  onFileDrop: (file: File) => void;
  onCancel: () => void;
  onSend: () => void;
}

export const Composer: React.FC<ComposerProps> = ({
  prompt,
  attachment,
  isSending,
  onPromptChange,
  onOpenFileChooser,
  onRemoveAttachment,
  onFileDrop,
  onCancel,
  onSend,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const canSend =
    !isSending && (prompt.trim().length > 0 || attachment !== null);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileDrop(file);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (canSend) {
      onSend();
    }
  };

  return (
    <form
      className="composer"
      onSubmit={handleSubmit}
      aria-label="Message and image composer"
    >
      <div
        className={`composer__dropzone ${
          isDragging ? 'composer__dropzone--dragging' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {attachment ? (
          <div className="composer__attached-wrap">
            <div className="composer__attachment-pill">
              <button
                type="button"
                className="composer__attachment-preview-btn"
                onClick={onOpenFileChooser}
                title="Change attached image"
              >
                {attachment.kind === 'uploaded' && attachment.previewUrl ? (
                  <img
                    src={attachment.previewUrl}
                    alt=""
                    className="composer__attachment-thumb-img"
                  />
                ) : (
                  <img
                    src={appleSmallSvg}
                    alt=""
                    width={22}
                    height={26}
                    className="composer__attachment-apple"
                  />
                )}
                <span className="composer__attachment-name">
                  {attachment.name}
                </span>
              </button>
              <button
                type="button"
                className="composer__attachment-remove"
                onClick={onRemoveAttachment}
                aria-label={`Remove ${attachment.name}`}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="composer__upload-trigger"
            onClick={onOpenFileChooser}
            disabled={isSending}
          >
            <span className="composer__upload-title">
              {isDragging ? 'Drop your file here!' : 'Drag your files here!'}
            </span>
            <span className="composer__upload-subtitle">
              Supports PNG, JPG, WEBP (or click to browse)
            </span>
          </button>
        )}
      </div>

      <div className="composer__divider" aria-hidden="true" />

      <div className="composer__controls">
        <label htmlFor="atlas-prompt-input" className="sr-only">
          Describe what you want to analyze
        </label>
        <input
          id="atlas-prompt-input"
          type="text"
          className="composer__input"
          placeholder="Text..."
          value={prompt}
          disabled={isSending}
          onChange={(e) => onPromptChange(e.target.value)}
          autoComplete="off"
        />

        <div className="composer__actions">
          <button
            type="button"
            className="composer__btn composer__btn--cancel"
            onClick={onCancel}
          >
            CANCEL
          </button>
          <button
            type="submit"
            className="composer__btn composer__btn--send"
            disabled={!canSend}
            aria-disabled={!canSend}
          >
            {isSending ? 'SENDING...' : 'SEND'}
          </button>
        </div>
      </div>
    </form>
  );
};
