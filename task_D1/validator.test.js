const { checkPassword } = require('./validator');


test('valid password', () => {
    expect(checkPassword('Saleh@2024')).toEqual({ isValid: true, message: '' });
});


test('fail because too short', () => {
  expect(checkPassword('Sal@12')).toEqual({
    isValid: false,
    message: 'Too short (min 8 characters)'
  });
});


test('A password with only lowercase + numbers should fail', () => {
  expect(checkPassword('saleh1234')).toEqual({
    isValid: false,
    message: 'Must contain an uppercase letter'
  });
});


test('Letters only, even with uppercase, should fail', () => {
  expect(checkPassword('SalehNasser')).toEqual({
    isValid: false,
    message: 'Must contain a number'
  });
});


test('Pass a number, null, or undefined instead of a string', () => {
  expect(checkPassword(112233445566)).toEqual({
    isValid: false,
    message: 'Password must be a string'
  });
});

test('What is the shortest possible valid password? Test exactly 8 chars.', () => {
  expect(checkPassword('Saleh001')).toEqual({
    isValid: true,
    message: ''
  });
});
