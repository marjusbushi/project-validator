const STORAGE_KEY = 'productValidationData';

export const saveProductData = (data) => {
  try {
    const existingData = getProductData();
    const updatedData = {
      ...existingData,
      ...data,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
    return true;
  } catch (error) {
    console.error('Error saving data:', error);
    return false;
  }
};

export const getProductData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error reading data:', error);
    return null;
  }
};

export const clearProductData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

export const initializeProductData = (initialData) => {
  const existing = getProductData();
  if (!existing || !existing.productId) {
    saveProductData(initialData);
  }
  return getProductData();
};



