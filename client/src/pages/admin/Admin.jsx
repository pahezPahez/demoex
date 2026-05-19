import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdmin, request } from '../../api';
import Notice from '../../components/common/Notice.jsx';
import Status from '../../components/common/Status.jsx';
import TopBar from '../../components/layout/TopBar.jsx';
import { prettyDate } from '../../utils/date.js';

const statuses = ['Все', 'Новая', 'Банкет назначен', 'Банкет завершен'];
const editStatuses = ['Новая', 'Банкет назначен', 'Банкет завершен'];

export default function Admin() {
  const navigate = useNavigate();
  const admin = getAdmin();
  const [status, setStatus] = useState('Все');
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!admin) return navigate('/login');
    loadData();
  }, [status]);

  async function loadData() {
    const data = await request(`/admin/requests?status=${encodeURIComponent(status)}`);
    setItems(data);
  }

  async function changeStatus(id, value) {
    try {
      await request(`/admin/requests/${id}`, 'PATCH', { status: value });
      setMessage('Статус изменён');
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteRequest(id) {
    try {
      await request(`/admin/requests/${id}`, 'DELETE');
      setMessage('Заявка удалена');
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!admin) return null;

  return (
    <section className="page">
      <Notice text={message} type={message.includes('Ошибка') ? 'bad' : 'ok'} onClose={() => setMessage('')} />
      <TopBar title="Администратор" text="Управление заявками" />

      <label className="filter">
        Фильтр заявок
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          {statuses.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>

      {items.length === 0 && <div className="empty">Заявок пока нет.</div>}

      {items.map((item) => (
        <article className="admin-card" key={item.id}>
          <div className="request-head">
            <div>
              <p>#{item.id} · {item.User?.login}</p>
              <h3>{item.User?.full_name}</h3>
            </div>
            <Status value={item.status} />
          </div>

          <div className="admin-info">
            <span>{item.Room?.title}</span>
            <span>{prettyDate(item.banquet_date)}</span>
            <span>{item.payment_method}</span>
            <span>{item.User?.phone}</span>
            <span>{item.User?.email}</span>
          </div>

          <label>
            Статус
            <select value={item.status} onChange={(event) => changeStatus(item.id, event.target.value)}>
              {editStatuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>

          <button className="delete-button" onClick={() => deleteRequest(item.id)}>
            Удалить заявку
          </button>

          {item.Review && <div className="review">Отзыв: {item.Review.text}</div>}
        </article>
      ))}
    </section>
  );
}
