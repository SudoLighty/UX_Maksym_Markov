import { ImageAttachment } from '../types/chat';

export function generateAssistantReply(
  prompt: string,
  attachment?: ImageAttachment
): string {
  const normalized = prompt.trim().toLowerCase();

  if (attachment?.kind === 'apples-preset') {
    if (normalized.includes('how many') || normalized.includes('koľko') || normalized.includes('count')) {
      return 'Detekcia úspešne vykonaná.';
    }
    return 'Detekcia úspešne vykonaná. Na obrázku sa nachádzajú 4 jablká.';
  }

  if (attachment) {
    if (normalized.includes('how many') || normalized.includes('koľko')) {
      return `Detekcia úspešne vykonaná pre súbor ${attachment.name}.`;
    }
    if (normalized.includes('light') || normalized.includes('retouch') || normalized.includes('color')) {
      return `Analýza osvetlenia pre ${attachment.name} dokončená. Odporúčam zjemniť tiene o +12 % a mierne vyvážiť bielu.`;
    }
    return `Detekcia úspešne vykonaná. Súbor ${attachment.name} bol analyzovaný podľa vášho zadania.`;
  }

  if (normalized.includes('hello') || normalized.includes('hi') || normalized.includes('ahoj')) {
    return 'Ahoj! Nahraj obrázok (PNG, JPG alebo WEBP) a napíš, čo mám na ňom analyzovať.';
  }

  return 'Požiadavka spracovaná. Pre vizuálnu detekciu pripoj prosím obrázok vo formáte PNG, JPG alebo WEBP.';
}
