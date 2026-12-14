import React from 'react';
import iconWarning from '../../assets/icon-warning.svg';
import './AlertBanner.css';

interface AlertBannerProps {
  message: string;
  detail?: string;
  onDismiss: () => void;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  message,
  detail,
  onDismiss,
}) => {
  return (
    <div className="alert-banner" role="alert" aria-live="assertive">
      <div className="alert-banner__content">
        <img
          src={iconWarning}
          alt=""
          width={34}
          height={34}
          className="alert-banner__icon"
        />
        <div className="alert-banner__text">
          <p className="alert-banner__title">{message}</p>
          {detail && <p className="alert-banner__detail">{detail}</p>}
        </div>
      </div>

      <button
        type="button"
        className="alert-banner__close"
        onClick={onDismiss}
        aria-label="Close error alert"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
};
