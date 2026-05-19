function checkPassword(password) {
  if (!password || password.length < 8) {
    return 'Пароль должен быть не короче 8 символов.';
  }

  return '';
}

module.exports = { checkPassword };
