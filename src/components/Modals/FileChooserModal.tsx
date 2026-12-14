import React, { useEffect, useRef } from 'react';
import { PROTOTYPE_FILE_OPTIONS } from '../../data/initialChats';
import { PrototypeFileOption } from '../../types/chat';
import appleSmallSvg from '../../assets/apple-small.svg';
import './Modals.css';

interface FileChooserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (option: PrototypeFileOption) => void;
  onSelectLocalFile: (file: File) => void;
}

export const FileChooserModal: React.FC<FileChooserModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset,
  onSelectLocalFile,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const firstOptionRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    firstOptionRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelectLocalFile(file);
    }
    event.target.value = '';
  };

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card modal-card--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="file-chooser-title"
      >
        <div className="modal-header">
          <h2 id="file-chooser-title" className="modal-title modal-title--sm">
            Select a file
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close file chooser"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="file-option-list">
          {PROTOTYPE_FILE_OPTIONS.map((option, index) => (
            <button
              key={option.id}
              ref={index === 0 ? firstOptionRef : undefined}
              type="button"
              className={`file-option ${
                option.kind === 'apples-preset' ? 'file-option--featured' : ''
              }`}
              onClick={() => onSelectPreset(option)}
            >
              {option.kind === 'apples-preset' ? (
                <div className="file-option__apple-thumb" aria-hidden="true">
                  {[0, 1, 2, 3].map((idx) => (
                    <img
                      key={idx}
                      src={appleSmallSvg}
                      alt=""
                      width={15}
                      height={18}
                    />
                  ))}
                </div>
              ) : (
                <div className="file-option__pdf-wrap" aria-hidden="true">
                  <div className="file-option__pdf-badge">PDF</div>
                </div>
              )}

              <div className="file-option__info">
                <span className="file-option__name">{option.name}</span>
                <span className="file-option__type">{option.label}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="file-chooser__footer">
          <p className="file-chooser__formats">PNG, JPG, WEBP</p>
          <input
            ref={fileInputRef}
            type="file"
            className="sr-only"
            onChange={handleFileChange}
            aria-label="Upload file from computer"
          />
          <button
            type="button"
            className="file-chooser__browse-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Browse device...
          </button>
        </div>
      </div>
    </div>
  );
};
