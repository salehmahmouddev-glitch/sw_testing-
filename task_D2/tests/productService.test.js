const ItemService = require('../productService');

describe('ItemService', () => {

    test('fetchItem', async () => {
        const store = {
            find: jest.fn().mockResolvedValue({ id: '1' })
        };

        const service = new ItemService(store);
        await service.fetchItem('1');

        expect(store.find).toHaveBeenCalledWith('1');
    });

    test('addItem', async () => {
        const store = {
            insert: jest.fn().mockResolvedValue({ name: 'mango' })
        };

        const service = new ItemService(store);
        await service.addItem({ name: 'mango' });

        expect(store.insert).toHaveBeenCalled();
    });

    test('error on fetch failure', async () => {
        const store = {
            find: jest.fn().mockRejectedValue(new Error('fail'))
        };

        const service = new ItemService(store);
        await expect(service.fetchItem('1')).rejects.toThrow('fail');
    });

});
