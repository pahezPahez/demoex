const { BookingRequest, Review } = require('../models');

async function createReview(req, res) {
  try {
    const requestItem = await BookingRequest.findOne({
      where: { id: req.body.request_id, user_id: req.body.user_id }
    });

    if (!requestItem) {
      return res.status(404).json({ message: 'Заявка не найдена.' });
    }

    if (requestItem.status === 'Новая') {
      return res.status(403).json({ message: 'Отзыв можно оставить после обработки заявки.' });
    }

    const oldReview = await Review.findOne({ where: { request_id: requestItem.id } });
    if (oldReview) {
      return res.status(409).json({ message: 'Отзыв уже оставлен.' });
    }

    const review = await Review.create({
      user_id: req.body.user_id,
      request_id: requestItem.id,
      text: req.body.text
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка сохранения отзыва.' });
  }
}

module.exports = { createReview };
