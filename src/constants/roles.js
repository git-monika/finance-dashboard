/**
 * Roles Constants
 * Application roles and their permissions
 */

export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest',
};

export const ROLE_PERMISSIONS = {
  admin: ['create', 'read', 'update', 'delete', 'export', 'admin'],
  user: ['create', 'read', 'update', 'export'],
  guest: ['read'],
};

export const ROLE_LABELS = {
  admin: 'Administrator',
  user: 'User',
  guest: 'Guest',
};

export default ROLES;
