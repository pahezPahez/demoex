import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { request, saveUser } from '../../api';
import Notice from '../../components/common/Notice.jsx';
import { checkPassword } from '../../utils/validation';

export default function Register() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    full_name: '',
    login: '',
    password: '',
    phone: '',
    email: ''
  });

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();

    const passwordError = checkPassword(form.password);
    if (passwordError) {
      setMessage(passwordError);
      return;
    }

    try {
      const data = await request('/register', 'POST', form);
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
        <h1>Регистрация</h1>
        <span>Заполните данные, чтобы создать заявку на банкет.</span>
      </div>

      <form className="simple-form" onSubmit={submit}>
        <input name="full_name" value={form.full_name} onChange={change} placeholder="ФИО" />
        <input name="login" value={form.login} onChange={change} placeholder="Логин" />
        <input name="password" value={form.password} onChange={change} placeholder="Пароль от 8 символов" type="password" minLength="8" />
        <input name="phone" value={form.phone} onChange={change} placeholder="Телефон" />
        <input name="email" value={form.email} onChange={change} placeholder="E-mail" />
        <button>Создать аккаунт</button>
      </form>

      <Link className="auth-link" to="/login">Уже есть аккаунт? Войти</Link>
    </section>
  );
}
