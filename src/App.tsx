import { useEffect, useRef, useState } from 'react';
import { INITIAL_CHATS } from './data/initialChats';
import {
  ActiveView,
  ChatMessage,
  ChatSession,
  ImageAttachment,
  PrototypeFileOption,
} from './types/chat';
import { validateImageFile } from './utils/fileValidation';
import { generateAssistantReply } from './utils/aiSimulator';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Topbar } from './components/Topbar/Topbar';
import { AlertBanner } from './components/AlertBanner/AlertBanner';
import { Conversation } from './components/Conversation/Conversation';
import { Composer } from './components/Composer/Composer';
import { FileChooserModal } from './components/Modals/FileChooserModal';
import { RenameChatModal } from './components/Modals/RenameChatModal';
import { DeleteChatModal } from './components/Modals/DeleteChatModal';
import { ImageGalleryView } from './components/Gallery/ImageGalleryView';
import './App.css';

interface ErrorState {
  message: string;
  detail?: string;
}

export function App() {
  const [chats, setChats] = useState<ChatSession[]>(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState<string>(INITIAL_CHATS[0].id);
  const [activeView, setActiveView] = useState<ActiveView>('chat');
  const [tokensLeft, setTokensLeft] = useState<number>(12);

  const [prompt, setPrompt] = useState<string>('');
  const [attachment, setAttachment] = useState<ImageAttachment | null>(null);
  const [errorAlert, setErrorAlert] = useState<ErrorState | null>(null);
  const [isSending, setIsSending] = useState<boolean>(false);

  const [isFileChooserOpen, setIsFileChooserOpen] = useState<boolean>(false);
  const [isRenameOpen, setIsRenameOpen] = useState<boolean>(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const sendingTimerRef = useRef<number | null>(null);

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) ?? chats[0] ?? null;

  useEffect(() => {
    return () => {
      if (sendingTimerRef.current !== null) {
        window.clearTimeout(sendingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const cancelInFlightRequest = () => {
    if (sendingTimerRef.current !== null) {
      window.clearTimeout(sendingTimerRef.current);
      sendingTimerRef.current = null;
    }
    setIsSending(false);
  };

  const handleNewChat = () => {
    cancelInFlightRequest();
    const newChat: ChatSession = {
      id: `chat-${Date.now()}`,
      title: 'New chat',
      group: 'TODAY',
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    setActiveView('chat');
    setPrompt('');
    setAttachment(null);
    setErrorAlert(null);
  };

  const handleSelectChat = (chatId: string) => {
    cancelInFlightRequest();
    setActiveChatId(chatId);
    setActiveView('chat');
    setErrorAlert(null);
  };

  const handleSelectPresetFile = (option: PrototypeFileOption) => {
    setIsFileChooserOpen(false);
    const validation = validateImageFile(option.name, option.mimeType);

    if (!validation.valid) {
      setErrorAlert({
        message: validation.errorMessage ?? 'Invalid type of file!!!',
        detail: `"${option.name}" is not supported. Please choose a PNG, JPG, or WEBP image.`,
      });
      return;
    }

    setErrorAlert(null);
    setAttachment({
      id: `att-${Date.now()}`,
      name: option.name,
      mimeType: option.mimeType,
      kind: 'apples-preset',
    });
  };

  const handleLocalFile = (file: File) => {
    setIsFileChooserOpen(false);
    const validation = validateImageFile(file.name, file.type);

    if (!validation.valid) {
      setErrorAlert({
        message: validation.errorMessage ?? 'Invalid type of file!!!',
        detail: `"${file.name}" is not supported. Please choose a PNG, JPG, or WEBP image.`,
      });
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setErrorAlert(null);
    setAttachment({
      id: `att-${Date.now()}`,
      name: file.name,
      mimeType: file.type || 'image/png',
      kind: 'uploaded',
      previewUrl,
    });
  };

  const handleCancelDraft = () => {
    cancelInFlightRequest();
    setPrompt('');
    setAttachment(null);
    setErrorAlert(null);
  };

  const handleSend = () => {
    if (!activeChat || isSending) return;

    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt && !attachment) return;

    if (tokensLeft <= 0) {
      setErrorAlert({
        message: 'No tokens remaining!',
        detail:
          'You have reached 0% tokens. Refill demo tokens in the sidebar to continue analyzing images.',
      });
      return;
    }

    const targetChatId = activeChat.id;
    const sentAttachment = attachment ?? undefined;
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      text: trimmedPrompt || 'Analyze this image',
      attachment: sentAttachment,
      isFavorite: false,
      createdAt: 'Just now',
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === targetChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );

    setPrompt('');
    setAttachment(null);
    setErrorAlert(null);
    setIsSending(true);

    sendingTimerRef.current = window.setTimeout(() => {
      const replyText = generateAssistantReply(
        userMessage.text,
        sentAttachment
      );
      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-a`,
        role: 'assistant',
        text: replyText,
        createdAt: 'Just now',
      };

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === targetChatId
            ? { ...chat, messages: [...chat.messages, assistantMessage] }
            : chat
        )
      );
      setTokensLeft((prev) => {
        const next = Math.max(0, prev - 4);
        if (next === 0) {
          setErrorAlert({
            message: 'No tokens remaining!',
            detail:
              'You have reached 0% tokens. Refill demo tokens in the sidebar to continue analyzing images.',
          });
        }
        return next;
      });
      setIsSending(false);
      sendingTimerRef.current = null;
    }, 900);
  };

  const handleRenameChat = (newTitle: string) => {
    if (!activeChat) return;
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat.id ? { ...chat, title: newTitle } : chat
      )
    );
    setIsRenameOpen(false);
  };

  const handleDeleteChat = () => {
    if (!activeChat) return;
    cancelInFlightRequest();

    const remaining = chats.filter((chat) => chat.id !== activeChat.id);
    if (remaining.length > 0) {
      setChats(remaining);
      setActiveChatId(remaining[0].id);
    } else {
      const fallbackChat: ChatSession = {
        id: `chat-${Date.now()}`,
        title: 'New chat',
        group: 'TODAY',
        messages: [],
      };
      setChats([fallbackChat]);
      setActiveChatId(fallbackChat.id);
    }
    setErrorAlert(null);
    setIsDeleteOpen(false);
  };

  const handleToggleFavorite = (chatId: string, messageId: string) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: chat.messages.map((msg) =>
                msg.id === messageId
                  ? { ...msg, isFavorite: !msg.isFavorite }
                  : msg
              ),
            }
          : chat
      )
    );
  };

  const topbarTitle =
    activeView === 'images'
      ? 'My images'
      : activeView === 'favorites'
        ? 'Favorites'
        : activeChat?.title ?? 'New chat';

  return (
    <div className="atlas-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Sidebar
        chats={chats}
        activeChatId={activeChat?.id ?? null}
        activeView={activeView}
        tokensLeft={tokensLeft}
        onRefillTokens={() => {
          setTokensLeft(12);
          setErrorAlert(null);
        }}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onSelectView={setActiveView}
      />

      <div className="atlas-workspace">
        <Topbar
          title={topbarTitle}
          canManageChat={activeView === 'chat' && activeChat !== null}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onRequestRename={() => setIsRenameOpen(true)}
          onRequestDelete={() => setIsDeleteOpen(true)}
        />

        <main id="main-content" className="atlas-main">
          {activeView === 'chat' && activeChat ? (
            <>
              <div className="atlas-scroll-area">
                {errorAlert && (
                  <AlertBanner
                    message={errorAlert.message}
                    detail={errorAlert.detail}
                    onDismiss={() => setErrorAlert(null)}
                  />
                )}

                <Conversation
                  messages={activeChat.messages}
                  isSending={isSending}
                  onToggleFavorite={(messageId) =>
                    handleToggleFavorite(activeChat.id, messageId)
                  }
                />
              </div>

              <div className="atlas-composer-dock">
                <Composer
                  prompt={prompt}
                  attachment={attachment}
                  isSending={isSending}
                  onPromptChange={setPrompt}
                  onOpenFileChooser={() => setIsFileChooserOpen(true)}
                  onRemoveAttachment={() => setAttachment(null)}
                  onFileDrop={handleLocalFile}
                  onCancel={handleCancelDraft}
                  onSend={handleSend}
                />
              </div>
            </>
          ) : (
            <div className="atlas-scroll-area atlas-scroll-area--gallery">
              <ImageGalleryView
                mode={activeView === 'favorites' ? 'favorites' : 'images'}
                chats={chats}
                onOpenChat={handleSelectChat}
                onToggleFavorite={handleToggleFavorite}
              />
            </div>
          )}
        </main>
      </div>

      <FileChooserModal
        isOpen={isFileChooserOpen}
        onClose={() => setIsFileChooserOpen(false)}
        onSelectPreset={handleSelectPresetFile}
        onSelectLocalFile={handleLocalFile}
      />

      <RenameChatModal
        isOpen={isRenameOpen}
        currentTitle={activeChat?.title ?? ''}
        onClose={() => setIsRenameOpen(false)}
        onSave={handleRenameChat}
      />

      <DeleteChatModal
        isOpen={isDeleteOpen}
        chatTitle={activeChat?.title ?? ''}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteChat}
      />
    </div>
  );
}

export default App;
