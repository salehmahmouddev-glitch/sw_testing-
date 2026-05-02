let cartItems = [];

const pushItem = (item) => cartItems.push(item);

const listItems = () => cartItems;

const clearCart = () => {
  cartItems = [];
};

module.exports = { pushItem, listItems, clearCart };
