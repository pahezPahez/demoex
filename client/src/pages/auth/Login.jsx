import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { request, saveAdmin, saveUser } from '../../api';
import Notice from '../../components/common/Notice.jsx';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ login: '', password: '' });
  const [message, setMessage] = useState('');

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();

    try {
      const data = await request('/login', 'POST', form);

      if (data.role === 'admin') {
        saveAdmin(data.admin);
        navigate('/admin');
        return;
      }

      saveUser(data.user);
      navigate('/cabinet');
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="page auth-page">
      <Notice text={message} type="bad" onClose={() => setMessage('')} />

      <div className="auth-title">
        <p>Банкетам.Нет</p>
        <h1>Вход</h1>
        <span>Пользователь и администратор входят через эту форму.</span>
      </div>

      <form className="simple-form" onSubmit={submit}>
        <input name="login" value={form.login} onChange={change} placeholder="Логин" />
        <input name="password" value={form.password} onChange={change} placeholder="Пароль" type="password" />
        <button>Войти</button>
      </form>

      <Link className="auth-link" to="/register">Зарегистрироваться</Link>
      <p className="hint">Админ: Admin26 / Demo20</p>
    </section>
  );
}
