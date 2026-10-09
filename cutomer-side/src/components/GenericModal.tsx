import React from "react";

interface GenericModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

export const GenericModal: React.FC<GenericModalProps> = ({
  isOpen,
  onClose,
  title,
  content,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md p-6 sm:p-8 shadow-2xl relative border border-gray-100 animate-scale-up">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-extrabold text-xl text-gray-900 font-heading">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="text-gray-600 text-sm font-medium leading-relaxed whitespace-pre-line mb-6 max-h-72 overflow-y-auto">
          {content}
        </div>

        <button
          onClick={onClose}
          className="w-full bg-[#2e7d32] text-white py-3.5 rounded-full font-bold text-sm card-interaction"
        >
          Got It
        </button>
      </div>
    </div>
  );
};
