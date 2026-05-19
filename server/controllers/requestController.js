const { BookingRequest, Review, Room } = require('../models');

async function createRequest(req, res) {
  try {
    const item = await BookingRequest.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка создания заявки.' });
  }
}

async function getUserRequests(req, res) {
  const items = await BookingRequest.findAll({
    where: { user_id: req.params.id },
    include: [Room, Review],
    order: [['createdAt', 'DESC']]
  });

  res.json(items);
}

async function deleteUserRequest(req, res) {
  try {
    const item = await BookingRequest.findOne({
      where: { id: req.params.requestId, user_id: req.params.userId }
    });

    if (!item) {
      return res.status(404).json({ message: 'Заявка не найдена.' });
    }

    await Review.destroy({ where: { request_id: item.id } });
    await item.destroy();

    res.json({ message: 'Заявка удалена.' });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка удаления заявки.' });
  }
}

module.exports = { createRequest, getUserRequests, deleteUserRequest };
