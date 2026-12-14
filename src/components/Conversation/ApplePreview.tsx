import React from 'react';
import { ImageAttachment } from '../../types/chat';
import appleSvg from '../../assets/apple.svg';

interface ApplePreviewProps {
  attachment: ImageAttachment;
  compact?: boolean;
}

export const ApplePreview: React.FC<ApplePreviewProps> = ({
  attachment,
  compact = false,
}) => {
  if (attachment.kind === 'uploaded' && attachment.previewUrl) {
    return (
      <div
        className={`image-preview ${compact ? 'image-preview--compact' : ''}`}
      >
        <img
          src={attachment.previewUrl}
          alt={`Uploaded preview of ${attachment.name}`}
          className="image-preview__uploaded-img"
        />
      </div>
    );
  }

  return (
    <div
      className={`image-preview image-preview--apples ${
        compact ? 'image-preview--compact' : ''
      }`}
      role="img"
      aria-label="Illustration of four apples in a row"
    >
      {[0, 1, 2, 3].map((idx) => (
        <img
          key={idx}
          src={appleSvg}
          alt=""
          width={compact ? 15 : 58}
          height={compact ? 18 : 68}
          className={compact ? 'apple-thumb-item' : 'apple-item'}
        />
      ))}
    </div>
  );
};
