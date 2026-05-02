const pricing = require('../pricing');
const { computeTotal } = require('../order');

describe('computeTotal', () => {

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test('50% discount', () => {
        jest.spyOn(pricing, 'fetchDiscount').mockReturnValue(0.5);

        const result = computeTotal(100);

        expect(result).toBe(50);
        expect(pricing.fetchDiscount).toHaveBeenCalled();
    });

});
