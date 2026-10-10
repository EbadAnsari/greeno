import React, { useState } from "react";

interface TermsPrivacyViewProps {
  onBack: () => void;
  initialTab?: "terms" | "privacy";
}

export const TermsPrivacyView: React.FC<TermsPrivacyViewProps> = ({
  onBack,
  initialTab = "terms",
}) => {
  const [activeTab, setActiveTab] = useState<"terms" | "privacy">(initialTab);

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
            Legal & Compliance
          </h2>
          <p className="text-xs text-gray-500 font-medium">
            Service Terms & Data Protection Policies
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 p-1 rounded-2xl">
        <button
          onClick={() => setActiveTab("terms")}
          className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === "terms"
              ? "bg-white text-gray-900 shadow-xs"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Terms & Conditions
        </button>
        <button
          onClick={() => setActiveTab("privacy")}
          className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
            activeTab === "privacy"
              ? "bg-white text-gray-900 shadow-xs"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Privacy Policy
        </button>
      </div>

      {activeTab === "terms" ? (
        <div className="bg-white rounded-2xl p-4 border border-gray-200 text-xs space-y-3.5 text-gray-700 leading-relaxed font-medium">
          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              1. Service Scope & Nagpur Coverage
            </h3>
            <p className="text-[11px] text-gray-600">
              Upgrade Mandi provides farm-harvested grocery delivery services strictly within designated service areas in Nagpur, India (including Dharampeth, Khamla, Civil Lines, Gokulpeth, Wardha Road, and Mihan).
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              2. 6:00 PM Order Cutoff & Next-Morning Delivery
            </h3>
            <p className="text-[11px] text-gray-600">
              Orders placed prior to 6:00 PM IST qualify for next-morning delivery between 9:00 AM and 12:00 PM. Orders placed after 6:00 PM IST will be processed in the next harvest cycle.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              3. Upgrade Standard Quality Guarantee
            </h3>
            <p className="text-[11px] text-gray-600">
              All delivered items undergo hygienic inspection. In the event of damaged or unsatisfactory produce, customers must notify support within 24 hours of delivery for replacement or credit.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              4. Payment & Pricing
            </h3>
            <p className="text-[11px] text-gray-600">
              Prices are inclusive of applicable local taxes. Cash on Delivery (COD) and digital payments via UPI are supported.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-4 border border-gray-200 text-xs space-y-3.5 text-gray-700 leading-relaxed font-medium">
          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              1. Information Collection
            </h3>
            <p className="text-[11px] text-gray-600">
              We collect customer name, delivery addresses, mobile numbers, and order history solely to fulfill farm-to-table delivery orders in Nagpur.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              2. Data Protection & Privacy
            </h3>
            <p className="text-[11px] text-gray-600">
              Your personal information is stored securely on local encrypted user sessions. Upgrade Mandi does not sell, rent, or trade customer data to third-party advertisers.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">
              3. Communication Preferences
            </h3>
            <p className="text-[11px] text-gray-600">
              We send critical SMS/WhatsApp notifications regarding order status, 6 PM cutoff reminders, and delivery timing updates. You can adjust notification settings anytime in My Account.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
