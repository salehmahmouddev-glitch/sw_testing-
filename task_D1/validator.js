function checkPassword(pwd) {
  if (typeof pwd !== 'string') {
    return { isValid: false, message: 'Password must be a string' };
  }

  if (pwd.length < 8) {
    return { isValid: false, message: 'Too short (min 8 characters)' };
  }

  if (!/[A-Z]/.test(pwd)) {
    return { isValid: false, message: 'Must contain an uppercase letter' };
  }

  if (!/[0-9]/.test(pwd)) {
    return { isValid: false, message: 'Must contain a number' };
  }

  return { isValid: true, message: '' };
}

module.exports = { checkPassword };
