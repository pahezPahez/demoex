import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../api';

export default function TopBar({ title, text, back }) {
  const navigate = useNavigate();

  function exit() {
    logout();
    navigate('/');
  }

  return (
    <header className="topbar">
      <div>
        <p>Банкетам.Нет</p>
        <h1>{title}</h1>
        {text && <span>{text}</span>}
      </div>

      <div className="topbar-buttons">
        {back && <button onClick={() => navigate(back)}>←</button>}
        <button onClick={exit}>☓</button>
      </div>
    </header>
  );
}
