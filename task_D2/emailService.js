async function dispatchWelcomeEmail(recipient) {
  console.log(`[emailService] Sending welcome email to ${recipient}`);
  return { success: true, to: recipient };
}

async function dispatchResetEmail(recipient, token) {
  console.log(`[emailService] Sending reset email to ${recipient}`);
  return { success: true, to: recipient, token: token };
}

module.exports = {
  dispatchWelcomeEmail,
  dispatchResetEmail,
};
