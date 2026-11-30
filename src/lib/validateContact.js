const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * @param {{ name: string, email: string, message: string }} values
 * @returns {Partial<Record<'name' | 'email' | 'message', string>>} one message per invalid field
 */
export function validateContact({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!message.trim()) errors.message = 'Write a message.';
  return errors;
}
