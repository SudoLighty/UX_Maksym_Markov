export type ChatGroup = 'TODAY' | 'YESTERDAY';

export type ActiveView = 'chat' | 'images' | 'favorites';

export type ImageAttachmentKind = 'apples-preset' | 'uploaded';

export interface ImageAttachment {
  id: string;
  name: string;
  mimeType: string;
  kind: ImageAttachmentKind;
  previewUrl?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  attachment?: ImageAttachment;
  isFavorite?: boolean;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  title: string;
  group: ChatGroup;
  messages: ChatMessage[];
}

export interface PrototypeFileOption {
  id: string;
  name: string;
  label: string;
  mimeType: string;
  kind: 'apples-preset' | 'invalid-pdf';
}
