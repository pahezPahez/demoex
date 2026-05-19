import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUser, request } from '../../api';
import BanquetSlider from '../../components/slider/BanquetSlider.jsx';
import BottomMenu from '../../components/layout/BottomMenu.jsx';
import Notice from '../../components/common/Notice.jsx';
import Status from '../../components/common/Status.jsx';
import TopBar from '../../components/layout/TopBar.jsx';
import { prettyDate } from '../../utils/date.js';

export default function Cabinet() {
  const navigate = useNavigate();
  const user = getUser();
  const [items, setItems] = useState([]);
  const [review, setReview] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) return navigate('/');
    loadData();
  }, []);

  async function loadData() {
    const data = await request(`/users/${user.id}/requests`);
    setItems(data);
  }

  async function sendReview(id) {
    try {
      await request('/reviews', 'POST', {
        user_id: user.id,
        request_id: id,
        text: review[id] || ''
      });

      setMessage('Отзыв сохранён');
      setReview({ ...review, [id]: '' });
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteRequest(id) {
    try {
      await request(`/users/${user.id}/requests/${id}`, 'DELETE');
      setMessage('Заявка удалена');
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!user) return null;

  return (
    <section className="page with-menu">
      <Notice text={message} type={message.includes('Ошибка') ? 'bad' : 'ok'} onClose={() => setMessage('')} />
      <TopBar title="Личный кабинет" text={user.full_name} />
      <BanquetSlider />

      <div className="action-card">
        <div>
          <p>Новая заявка</p>
          <b>Выберите зал и дату</b>
        </div>
        <Link to="/request">+</Link>
      </div>

      <h2 className="block-title">История заявок</h2>
      {items.length === 0 && <div className="empty">Заявок пока нет.</div>}

      {items.map((item) => (
        <article className="request-card" key={item.id}>
          <div className="request-head">
            <div>
              <p>{item.Room?.type}</p>
              <h3>{item.Room?.title}</h3>
            </div>
            <Status value={item.status} />
          </div>

          <span>Дата: {prettyDate(item.banquet_date)}</span>
          <span>Оплата: {item.payment_method}</span>

          {item.Review && <div className="review">Ваш отзыв: {item.Review.text}</div>}

          <button className="delete-button" onClick={() => deleteRequest(item.id)}>
            Удалить заявку
          </button>

          {!item.Review && item.status !== 'Новая' && (
            <div className="review-form">
              <textarea
                placeholder="Ваш отзыв"
                value={review[item.id] || ''}
                onChange={(event) => setReview({ ...review, [item.id]: event.target.value })}
              />
              <button onClick={() => sendReview(item.id)}>Оставить отзыв</button>
            </div>
          )}
        </article>
      ))}

      <BottomMenu />
    </section>
  );
}
