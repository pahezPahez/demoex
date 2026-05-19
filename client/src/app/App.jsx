import React, { useEffect, useState } from 'react';
import { logout, request } from '../api';
import AppRoutes from './routes.jsx';

const SERVER_SESSION_KEY = 'bn_server_session';
const USER_KEY = 'bn_user';
const ADMIN_KEY = 'bn_admin';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function checkServerSession() {
      try {
        const data = await request('/session');
        const savedSession = localStorage.getItem(SERVER_SESSION_KEY);
        const hasOldAccount = localStorage.getItem(USER_KEY) || localStorage.getItem(ADMIN_KEY);

        if ((savedSession && savedSession !== data.id) || (!savedSession && hasOldAccount)) {
          logout();
        }

        localStorage.setItem(SERVER_SESSION_KEY, data.id);
      } catch (error) {
        console.log('Сервер пока недоступен');
      } finally {
        setReady(true);
      }
    }

    checkServerSession();
  }, []);

  if (!ready) {
    return <main className="phone" />;
  }

  return (
    <main className="phone">
      <AppRoutes />
    </main>
  );
}
