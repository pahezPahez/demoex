import React, { useEffect } from 'react';

export default function Notice({ text, type = 'ok', onClose }) {
  useEffect(() => {
    if (!text) return undefined;

    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, 2500);

    return () => clearTimeout(timer);
  }, [text, onClose]);

  if (!text) return null;
  return <div className={`notice ${type}`}>{text}</div>;
}
