const db = require('./db');

async function getUserById(userId) {
  return db.findUserById(userId);
}

async function getUserByEmail(emailAddr) {
  return db.findUserByEmail(emailAddr);
}

async function createUser(payload) {
  return db.saveUser(payload);
}

async function removeUser(userId) {
  return db.deleteUser(userId);
}

module.exports = {
  getUserById,
  getUserByEmail,
  createUser,
  removeUser,
};
