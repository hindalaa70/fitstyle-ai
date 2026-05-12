import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000',
});

// Analyze body shape
export const analyzeBodyShape = async (imageFile) => {
  const formData = new FormData();
  formData.append('file', imageFile);
  const res = await API.post('/api/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 30000,
  });
  return res.data;
};

// Virtual Try-On — person actually wears garment
export const virtualTryOn = async (personImageBase64, garmentImageUrl, description) => {
  const res = await API.post('/api/tryon', {
    person_image:        personImageBase64,
    garment_image_url:   garmentImageUrl,
    garment_description: description,
  }, {
    timeout: 180000, // 3 minutes
  });
  return res.data;
};

export default API;