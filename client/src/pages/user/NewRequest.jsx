import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, request } from '../../api';
import BottomMenu from '../../components/layout/BottomMenu.jsx';
import Notice from '../../components/common/Notice.jsx';
import TopBar from '../../components/layout/TopBar.jsx';
import { localDateTime } from '../../utils/date.js';

export default function NewRequest() {
  const navigate = useNavigate();
  const user = getUser();
  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    room_id: '',
    banquet_date: localDateTime(),
    payment_method: 'Карта'
  });

  useEffect(() => {
    if (!user) return navigate('/');

    request('/rooms').then((data) => {
      setRooms(data);
      if (data[0]) {
        setForm((oldForm) => ({ ...oldForm, room_id: data[0].id }));
      }
    });
  }, []);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();

    try {
      await request('/requests', 'POST', { ...form, user_id: user.id });
      navigate('/cabinet');
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!user) return null;

  return (
    <section className="page with-menu">
      <Notice text={message} type="bad" onClose={() => setMessage('')} />
      <TopBar title="Новая заявка" text="Выбор помещения" back="/cabinet" />

      <form className="card-form" onSubmit={submit}>
        <h2>Помещение</h2>

        <div className="room-list">
          {rooms.map((room) => (
            <label className={String(form.room_id) === String(room.id) ? 'room active' : 'room'} key={room.id}>
              <input
                type="radio"
                name="room_id"
                value={room.id}
                checked={String(form.room_id) === String(room.id)}
                onChange={change}
              />
              <b>{room.title}</b>
              <small>{room.type}</small>
              <p>{room.description}</p>
            </label>
          ))}
        </div>

        <label>
          Дата начала банкета
          <input type="datetime-local" name="banquet_date" value={form.banquet_date} onChange={change} />
        </label>

        <label>
          Способ оплаты
          <select name="payment_method" value={form.payment_method} onChange={change}>
            <option>Карта</option>
            <option>Наличные</option>
            <option>Перевод</option>
          </select>
        </label>

        <button>Отправить заявку</button>
      </form>

      <BottomMenu />
    </section>
  );
}
