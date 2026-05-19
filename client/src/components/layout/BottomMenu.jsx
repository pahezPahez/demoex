import React from 'react';
import { Link } from 'react-router-dom';

export default function BottomMenu() {
  return (
    <nav className="bottom-menu">
      <Link to="/cabinet">Кабинет</Link>
      <Link to="/request">Заявка</Link>
    </nav>
  );
}
