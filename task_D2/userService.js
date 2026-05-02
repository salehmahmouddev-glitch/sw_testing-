const repo = require('./userRepository');
const { dispatchWelcomeEmail } = require('./emailService');

async function getUserProfile(userId) {
  const record = await repo.getUserById(userId);
  if (!record) throw new Error('User not found');

  return {
    id:    record.id,
    name:  record.name,
    email: record.email,
  };
}

async function registerUser(userData) {
  const duplicate = await repo.getUserByEmail(userData.email);
  if (duplicate) throw new Error('Email already in use');

  const newUser = await repo.createUser({
    name:  userData.name,
    email: userData.email,
    role:  'viewer',
  });

  await dispatchWelcomeEmail(newUser.email);

  return newUser;
}

async function deleteUser(userId) {
  const removed = await repo.removeUser(userId);
  if (!removed) throw new Error('User not found');
  return { success: true };
}

module.exports = {
  getUserProfile,
  registerUser,
  deleteUser,
};
