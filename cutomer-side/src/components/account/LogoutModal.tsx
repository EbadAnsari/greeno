import React from "react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmLogout: () => void;
}

export const LogoutModal: React.FC<LogoutModalProps> = ({
  isOpen,
  onClose,
  onConfirmLogout,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 shadow-2xl relative border border-gray-100 text-center space-y-4 animate-scale-up">
        <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 mx-auto flex items-center justify-center font-bold">
          <span className="material-symbols-outlined text-3xl">logout</span>
        </div>

        <div>
          <h3 className="font-extrabold text-lg text-gray-900 font-heading">
            Log Out of Upgrade Mandi?
          </h3>
          <p className="text-xs text-gray-500 font-medium mt-1 leading-relaxed">
            Your saved items, delivery addresses, and cart will remain securely saved on this device.
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirmLogout();
              onClose();
            }}
            className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow-md transition-colors"
          >
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
};
