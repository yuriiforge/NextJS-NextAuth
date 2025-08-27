import { hash } from 'bcrypt';

export async function hashPassword(password) {
  return hash(password, 12);
}
