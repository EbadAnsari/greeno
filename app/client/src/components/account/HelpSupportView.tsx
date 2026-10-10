import React, { useState } from "react";

interface HelpSupportViewProps {
  onBack: () => void;
  onOpenAiNutritionist?: () => void;
}

interface FAQItem {
  question: string;
  answer: string;
  category: "Orders" | "Delivery" | "Quality" | "Account";
}

const FAQS: FAQItem[] = [
  {
    question: "When will my order arrive?",
    answer: "Orders placed by 6 PM are harvested, night-sorted, quality checked overnight, and delivered fresh to your doorstep the next morning between 9 AM and 12 PM.",
    category: "Delivery",
  },
  {
    question: "What is the 15-Hour Freshness Journey?",
    answer: "Upgrade Mandi bypasses traditional mandi storage. Produce harvested from local farms at 6 PM undergoes chilled night sorting and arrives at your home by 9 AM next morning.",
    category: "Quality",
  },
  {
    question: "What happens if I order after 6:00 PM?",
    answer: "Orders placed after the 6:00 PM cutoff are queued for the following day's farm harvest to ensure you always receive maximum freshness.",
    category: "Orders",
  },
  {
    question: "What if a product fails the Upgrade Standard?",
    answer: "Every order is 100% inspected. If any produce item fails your quality expectation, we offer hassle-free replacement or credit refund within 24 hours.",
    category: "Quality",
  },
  {
    question: "How do I apply coupon codes?",
    answer: "Go to Coupons & Offers in My Account, copy your preferred coupon code, and paste it into the Promo Code field during checkout.",
    category: "Account",
  },
  {
    question: "Which areas in Nagpur do you deliver to?",
    answer: "We currently cover Dharampeth, Khamla, Civil Lines, Gokulpeth, Ramdas Peth, Sadar, Wardha Road, Mihan, Pratap Nagar, and Manewada.",
    category: "Delivery",
  },
];

export const HelpSupportView: React.FC<HelpSupportViewProps> = ({
  onBack,
  onOpenAiNutritionist,
}) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredFaqs =
    selectedCategory === "All"
      ? FAQS
      : FAQS.filter((f) => f.category === selectedCategory);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h2 className="text-base font-extrabold text-gray-900 font-heading">
            Help & Support
          </h2>
          <p className="text-xs text-gray-500 font-medium">
            Frequently Asked Questions & Customer Support
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {["All", "Delivery", "Quality", "Orders", "Account"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex-shrink-0 ${
              selectedCategory === cat
                ? "bg-[#2e7d32] text-white shadow-xs"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-2.5">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="border border-gray-200 rounded-2xl bg-white overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-4 text-left font-extrabold text-xs text-gray-900 flex items-center justify-between gap-3 hover:bg-gray-50/50 transition-colors"
              >
                <span>{faq.question}</span>
                <span
                  className={`material-symbols-outlined text-xl text-gray-400 transition-transform ${
                    isOpen ? "rotate-180 text-[#2e7d32]" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs text-gray-600 font-medium leading-relaxed border-t border-gray-100 bg-emerald-50/20">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Support Card */}
      <div className="bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#2e7d32] flex items-center justify-center font-bold">
            <span className="material-symbols-outlined text-xl">headset_mic</span>
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-gray-900">
              Need Direct Assistance?
            </h4>
            <p className="text-[11px] text-gray-500 font-medium">
              Our Nagpur customer happiness team is available 8 AM – 8 PM
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
          <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-700 text-base">mail</span>
            <div>
              <span className="text-[10px] text-gray-400 font-bold block">Support Email</span>
              <span className="font-bold text-gray-800 text-[11px]">support@upgrademandi.com</span>
            </div>
          </div>

          <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-700 text-base">location_on</span>
            <div>
              <span className="text-[10px] text-gray-400 font-bold block">Nagpur Hub</span>
              <span className="font-bold text-gray-800 text-[11px]">Dharampeth Central, Nagpur</span>
            </div>
          </div>
        </div>

        {onOpenAiNutritionist && (
          <button
            onClick={() => {
              onBack();
              onOpenAiNutritionist();
            }}
            className="w-full bg-emerald-50 hover:bg-emerald-100 text-[#2e7d32] border border-emerald-200 py-2.5 rounded-xl text-xs font-black transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">smart_toy</span>
            <span>ASK AI NUTRITIONIST FOR RECOMMENDATIONS</span>
          </button>
        )}
      </div>
    </div>
  );
};
