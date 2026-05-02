let isActive = false;

const dataStore = {
  users: [
    { id: 1, name: 'Saleh Nasser',  email: 'saleh@example.com',  role: 'admin'  },
    { id: 2, name: 'Omar Tarek',    email: 'omar@example.com',   role: 'viewer' },
    { id: 3, name: 'Nada Youssef',  email: 'nada@example.com',   role: 'viewer' },
  ],
  nextId: 4,
};

const db = {
  connect() {
    isActive = true;
    console.log('[db] Connected');
  },

  disconnect() {
    isActive = false;
    console.log('[db] Disconnected');
  },

  isConnected() {
    return isActive;
  },

  findUserById(userId) {
    return dataStore.users.find(u => u.id === userId) || null;
  },

  findUserByEmail(emailAddr) {
    return dataStore.users.find(u => u.email === emailAddr) || null;
  },

  saveUser(payload) {
    const newUser = { id: dataStore.nextId++, ...payload };
    dataStore.users.push(newUser);
    return newUser;
  },

  deleteUser(userId) {
    const idx = dataStore.users.findIndex(u => u.id === userId);
    if (idx === -1) return false;
    dataStore.users.splice(idx, 1);
    return true;
  },

  getAllUsers() {
    return [...dataStore.users];
  },

  reset() {
    dataStore.users = [
      { id: 1, name: 'Saleh Nasser',  email: 'saleh@example.com',  role: 'admin'  },
      { id: 2, name: 'Omar Tarek',    email: 'omar@example.com',   role: 'viewer' },
      { id: 3, name: 'Nada Youssef',  email: 'nada@example.com',   role: 'viewer' },
    ];
    dataStore.nextId = 4;
  },
};

module.exports = db;
