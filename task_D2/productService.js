class ItemService {
  constructor(store) {
    this.store = store;
  }

  async fetchItem(itemId) {
    return this.store.find(itemId);
  }

  async addItem(itemData) {
    return this.store.insert(itemData);
  }
}

module.exports = ItemService;
