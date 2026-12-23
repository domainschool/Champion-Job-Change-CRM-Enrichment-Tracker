import { useEffect } from 'react';

interface ShortcutOptions {
  onOpenCommandPalette: () => void;
  onEscape: () => void;
  onNavigateList: (direction: 'next' | 'prev') => void;
  onApproveActive?: () => void;
  isDrawerOpen: boolean;
}

export function useKeyboardShortcuts({
  onOpenCommandPalette,
  onEscape,
  onNavigateList,
  onApproveActive,
  isDrawerOpen,
}: ShortcutOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target !== null &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenCommandPalette();
        return;
      }

      if (event.key === 'Escape') {
        onEscape();
        return;
      }

      if (
        isDrawerOpen &&
        (event.metaKey || event.ctrlKey) &&
        event.key === 'Enter' &&
        onApproveActive
      ) {
        event.preventDefault();
        onApproveActive();
        return;
      }

      if (isTyping) return;

      if (event.key.toLowerCase() === 'j') {
        event.preventDefault();
        onNavigateList('next');
      } else if (event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onNavigateList('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, onApproveActive, onEscape, onNavigateList, onOpenCommandPalette]);
}

