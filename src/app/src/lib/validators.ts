/**
 * Brazilian data validators
 */

/**
 * Validate CPF (Brazilian ID number)
 */
export function validateCPF(cpf: string): boolean {
  if (!cpf) return false;

  // Remove formatting
  const cleanCPF = cpf.replace(/[^\d]/g, '');

  if (cleanCPF.length !== 11) return false;

  // Check if all digits are the same (invalid CPF)
  if (/^(\d)\1{10}$/.test(cleanCPF)) return false;

  // Validate check digits
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cleanCPF.charAt(9))) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cleanCPF.charAt(10))) return false;

  return true;
}

/**
 * Validate Brazilian phone number
 */
export function validatePhone(phone: string): boolean {
  if (!phone) return false;

  // Remove formatting
  const cleanPhone = phone.replace(/[^\d]/g, '');

  // Brazilian phone: 10 or 11 digits (with or without 9 in mobile)
  return cleanPhone.length === 10 || cleanPhone.length === 11;
}

/**
 * Validate email
 */
export function validateEmail(email: string): boolean {
  if (!email) return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Format CPF for display
 */
export function formatCPF(cpf: string): string {
  const clean = cpf.replace(/[^\d]/g, '');
  if (clean.length !== 11) return cpf;

  return clean.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

/**
 * Format phone for display
 */
export function formatPhone(phone: string): string {
  const clean = phone.replace(/[^\d]/g, '');

  if (clean.length === 11) {
    return clean.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  } else if (clean.length === 10) {
    return clean.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }

  return phone;
}
