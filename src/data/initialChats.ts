import { ChatSession, PrototypeFileOption } from '../types/chat';

export const PROTOTYPE_FILE_OPTIONS: PrototypeFileOption[] = [
  {
    id: 'preset-apples',
    name: 'apples.png',
    label: 'PNG',
    mimeType: 'image/png',
    kind: 'apples-preset',
  },
  {
    id: 'preset-document',
    name: 'document.pdf',
    label: 'PDF',
    mimeType: 'application/pdf',
    kind: 'invalid-pdf',
  },
];

export const INITIAL_CHATS: ChatSession[] = [
  {
    id: 'chat-new-shoot',
    title: 'New shoot',
    group: 'TODAY',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        text: 'How many apples there?',
        attachment: {
          id: 'att-apples-1',
          name: 'apples.png',
          mimeType: 'image/png',
          kind: 'apples-preset',
        },
        isFavorite: true,
        createdAt: 'Today, 10:14',
      },
      {
        id: 'msg-2',
        role: 'assistant',
        text: '4.',
        createdAt: 'Today, 10:14',
      },
    ],
  },
  {
    id: 'chat-soft-lights',
    title: 'Soft lights',
    group: 'TODAY',
    messages: [
      {
        id: 'msg-soft-1',
        role: 'user',
        text: 'Check exposure balance on apples.png',
        attachment: {
          id: 'att-apples-soft',
          name: 'apples.png',
          mimeType: 'image/png',
          kind: 'apples-preset',
        },
        isFavorite: false,
        createdAt: 'Today, 09:05',
      },
      {
        id: 'msg-soft-2',
        role: 'assistant',
        text: 'Soft highlights look even across all 4 objects. No clipped areas detected.',
        createdAt: 'Today, 09:05',
      },
    ],
  },
  {
    id: 'chat-collections',
    title: 'Collections',
    group: 'YESTERDAY',
    messages: [
      {
        id: 'msg-col-1',
        role: 'user',
        text: 'Group objects by silhouette in apples.png',
        attachment: {
          id: 'att-apples-col',
          name: 'apples.png',
          mimeType: 'image/png',
          kind: 'apples-preset',
        },
        isFavorite: false,
        createdAt: 'Yesterday, 16:42',
      },
      {
        id: 'msg-col-2',
        role: 'assistant',
        text: 'Detected 1 consistent shape cluster containing 4 matching items.',
        createdAt: 'Yesterday, 16:42',
      },
    ],
  },
  {
    id: 'chat-prod-retouch',
    title: 'Prod retouch',
    group: 'YESTERDAY',
    messages: [
      {
        id: 'msg-ret-1',
        role: 'user',
        text: 'How many apples there?',
        attachment: {
          id: 'att-apples-ret',
          name: 'apples.png',
          mimeType: 'image/png',
          kind: 'apples-preset',
        },
        isFavorite: false,
        createdAt: 'Yesterday, 14:20',
      },
      {
        id: 'msg-ret-2',
        role: 'assistant',
        text: '4.',
        createdAt: 'Yesterday, 14:20',
      },
    ],
  },
];
