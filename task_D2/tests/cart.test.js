const { pushItem, listItems, clearCart } = require('../cart');

describe('cart', () => {

  beforeEach(() => {
    clearCart();
  });

  test('add 1 item', () => {
    pushItem('saleh');
    expect(listItems().length).toBe(1);
  });

  test('add 2 items', () => {
    pushItem('omar');
    pushItem('nada');
    expect(listItems().length).toBe(2);
  });

});
