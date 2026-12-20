export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function isValidPhone(value: string): boolean {
  const digits = digitsOnly(value);
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
}

export function isValidZip(value: string): boolean {
  return /^\d{5}$/.test(value.trim());
}

export function required(value: string): boolean {
  return value.trim().length > 0;
}
