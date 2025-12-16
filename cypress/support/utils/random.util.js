/**
 * Created by Darma Putra
 * Random Data Generation Utilities
 */

export const generateAddonName = (prefix = 'Addon') => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);

  return `${prefix}-${timestamp}-${random}`;
};

export const generateRandomPrice = (min = 10000, max = 100000) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}