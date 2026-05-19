const { BookingRequest, Review, Room, User } = require('../models');
const statuses = require('../utils/statuses');

async function getRequests(req, res) {
  const where = req.query.status && req.query.status !== 'Все'
    ? { status: req.query.status }
    : {};

  const items = await BookingRequest.findAll({
    where,
    include: [User, Room, Review],
    order: [['createdAt', 'DESC']]
  });

  res.json(items);
}

async function changeStatus(req, res) {
  try {
    if (!statuses.includes(req.body.status)) {
      return res.status(400).json({ message: 'Такого статуса нет.' });
    }

    const item = await BookingRequest.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Заявка не найдена.' });
    }

    item.status = req.body.status;
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка изменения статуса.' });
  }
}

async function deleteRequest(req, res) {
  try {
    const item = await BookingRequest.findByPk(req.params.id);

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

module.exports = { getRequests, changeStatus, deleteRequest };
