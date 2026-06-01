// Utility functions for localStorage management

const STORAGE_PREFIX = 'luxe_';

export const savePreference = (key, value) => {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
    return false;
  }
};

export const loadPreference = (key) => {
  try {
    const item = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (item === null) return null;
    return JSON.parse(item);
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

export const removePreference = (key) => {
  try {
    localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    return true;
  } catch (error) {
    console.error('Failed to remove from localStorage:', error);
    return false;
  }
};

// Save scroll position
export const saveScrollPosition = (path, position) => {
  savePreference(`scroll_${path}`, position);
};

export const loadScrollPosition = (path) => {
  return loadPreference(`scroll_${path}`);
};

// Save theme/view preference
export const saveViewMode = (mode) => {
  savePreference('viewMode', mode);
};

export const loadViewMode = () => {
  return loadPreference('viewMode') || 'grid';
};