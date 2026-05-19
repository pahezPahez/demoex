const { User } = require('../models');
const admin = require('../config/admin');
const safeUser = require('../utils/safeUser');
const { checkPassword } = require('../utils/validation');

async function register(req, res) {
  try {
    const passwordError = checkPassword(req.body.password);
    if (passwordError) {
      return res.status(400).json({ message: passwordError });
    }

    const userExists = await User.findOne({ where: { login: req.body.login } });

    if (userExists || req.body.login === admin.login) {
      return res.status(409).json({ message: 'Такой логин уже занят.' });
    }

    const user = await User.create(req.body);
    res.status(201).json({ user: safeUser(user) });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка регистрации.' });
  }
}

async function login(req, res) {
  try {
    const { login, password } = req.body;

    if (login === admin.login && password === admin.password) {
      return res.json({ role: 'admin', admin: { login: admin.login } });
    }

    const user = await User.findOne({ where: { login } });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Неверный логин или пароль.' });
    }

    res.json({ role: 'user', user: safeUser(user) });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка входа.' });
  }
}

module.exports = { register, login };
