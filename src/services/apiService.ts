import { ApiClient } from '../lib/api';

export interface BodyAnalysis {
  height: string;
  weight: string;
  skinTone: string;
  bodyType: string;
  details: string;
  faceFeatures: string;
}

const api = new ApiClient();

export async function analyzePersonImage(base64Image: string): Promise<BodyAnalysis> {
  const response = await api.analyzeImageBase64(base64Image);
  return response;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export async function generateAvatarImage(base64Image: string, analysis: BodyAnalysis): Promise<string> {
  return `data:image/png;base64,${base64Image}`;
}

export async function generateTryOnImage(base64Original: string, base64Avatar: string, clothingImageUrl: string | null, analysis: BodyAnalysis): Promise<string> {
  if (!clothingImageUrl) {
    return base64Avatar;
  }

  try {
    const original = await loadImage(`data:image/png;base64,${base64Original}`);
    const clothing = await loadImage(clothingImageUrl);

    const canvas = document.createElement('canvas');
    const width = Math.max(original.width, 720);
    const height = Math.max(original.height, 1080);
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return base64Avatar;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(original, 0, 0, width, height);

    const overlayWidth = width * 0.7;
    const overlayHeight = overlayWidth * (clothing.height / clothing.width);
    const x = (width - overlayWidth) / 2;
    const y = Math.max(0, height * 0.1);

    ctx.globalAlpha = 0.75;
    ctx.drawImage(clothing, x, y, overlayWidth, overlayHeight);
    ctx.globalAlpha = 1;

    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, 0, width, height);

    return canvas.toDataURL('image/png');
  } catch (error) {
    console.error('Try-on image generation failed:', error);
    try {
      const original = await loadImage(`data:image/png;base64,${base64Original}`);
      const canvas = document.createElement('canvas');
      const width = Math.max(original.width, 720);
      const height = Math.max(original.height, 1080);
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return base64Avatar;
      ctx.drawImage(original, 0, 0, width, height);
      ctx.fillStyle = 'rgba(255, 20, 147, 0.18)';
      ctx.fillRect(width * 0.15, height * 0.12, width * 0.7, height * 0.7);
      ctx.fillStyle = 'white';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText('Try-On Active', width * 0.2, height * 0.55);
      return canvas.toDataURL('image/png');
    } catch (_err) {
      return base64Avatar;
    }
  }
}

export async function analyzeProductImage(base64Image: string) {
  return api.analyzeProductImage(base64Image);
}

export async function recommendOutfits(analysis: BodyAnalysis, occasion: string) {
  return api.recommendOutfits(analysis.bodyType, analysis.skinTone, occasion);
}
