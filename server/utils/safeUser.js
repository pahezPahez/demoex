function safeUser(user) {
  return {
    id: user.id,
    login: user.login,
    full_name: user.full_name,
    phone: user.phone,
    email: user.email
  };
}

module.exports = safeUser;
