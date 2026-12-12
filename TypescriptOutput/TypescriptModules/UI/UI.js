export function openModal(modalId) {
    var _a;
    const modalEl = document.getElementById(modalId);
    if (!modalEl) {
        throw new Error('Missing dialog element');
    }
    const ModalClass = (_a = window.bootstrap) === null || _a === void 0 ? void 0 : _a.Modal;
    if (!ModalClass) {
        throw new Error('Bootstrap Modal is not loaded');
    }
    const modal = ModalClass.getOrCreateInstance(modalEl);
    modal.show();
}
