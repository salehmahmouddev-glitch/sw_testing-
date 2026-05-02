const { registerUser, getUserProfile, deleteUser } = require('./userService');

async function handleRegister(userData) {
  const newUser = await registerUser(userData);
  return { success: true, user: newUser };
}

async function handleGetProfile(userId) {
  const profile = await getUserProfile(userId);
  return { success: true, profile };
}

async function handleDeleteUser(userId) {
  await deleteUser(userId);
  return { success: true };
}

module.exports = {
  handleRegister,
  handleGetProfile,
  handleDeleteUser,
};
