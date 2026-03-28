import { randomUUID } from 'node:crypto';
import { createDefaultSettings, toPublicUser } from './schemas/user.schema.js';

/**
 * In-memory user store. Swap this module for a DB repository without changing routes.
 */
class UserStore {
  /** @type {Map<string, import('./schemas/user.schema.js').UserRecord>} */
  #byEmail = new Map();

  /** @type {Map<string, import('./schemas/user.schema.js').UserRecord>} */
  #byId = new Map();

  hasEmail(email) {
    return this.#byEmail.has(email);
  }

  findByEmail(email) {
    return this.#byEmail.get(email) ?? null;
  }

  findById(id) {
    return this.#byId.get(id) ?? null;
  }

  /**
   * @param {Omit<import('./schemas/user.schema.js').UserRecord, 'id' | 'createdAt' | 'settings'> & { passwordHash: string }} input
   */
  create(input) {
    const id = `u-${randomUUID()}`;
    const record = {
      id,
      email: input.email,
      passwordHash: input.passwordHash,
      name: input.name,
      phone: input.phone ?? '',
      createdAt: new Date().toISOString(),
      settings: createDefaultSettings(input.email, input.phone ?? ''),
    };
    this.#byEmail.set(record.email, record);
    this.#byId.set(record.id, record);
    return record;
  }

  persist(record) {
    this.#byEmail.set(record.email, record);
    this.#byId.set(record.id, record);
  }

  getPublicUser(record) {
    return toPublicUser(record);
  }
}

export const userStore = new UserStore();
