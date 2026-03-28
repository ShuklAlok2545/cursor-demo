import { userStore } from '../models/user.model.js';

export function getProfileWithSettings(user) {
  return {
    user: userStore.getPublicUser(user),
    settings: { ...user.settings },
  };
}

export function updateUserSettings(user, patch) {
  const next = { ...user.settings, ...patch };
  user.settings = next;
  userStore.persist(user);
  return { settings: { ...user.settings } };
}
