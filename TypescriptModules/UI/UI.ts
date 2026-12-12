
export  interface Window {
    bootstrap?: {
      Modal: {
        getOrCreateInstance(element: Element): { show(): void };
      };
    };
  }

  export function openModal(modalId: string) {
  const modalEl = document.getElementById(modalId);
  if (!modalEl) {
    throw new Error('Missing dialog element');
  }

  const ModalClass = window.bootstrap?.Modal;
  if (!ModalClass) {
    throw new Error('Bootstrap Modal is not loaded');
  }

  const modal = ModalClass.getOrCreateInstance(modalEl);
  modal.show();
}