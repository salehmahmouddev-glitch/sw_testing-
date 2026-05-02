const pricing = require('./pricing');

const computeTotal = (amount) => {
    const rate = pricing.fetchDiscount();
    return amount - amount * rate;
};

module.exports = { computeTotal };
