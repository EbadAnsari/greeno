import React, { useState } from "react";
import { DeliveryAddress } from "../../types";

const SUPPORTED_NAGPUR_AREAS = [
  "Main City",
  "Khamla",
  "Gokulpeth",
  "Ramdas peth",
  "Sadar",
  "Civil Lines",
  "Dharampeth",
  "Wardha Road",
  "Mihan",
  "Pratap Nagar",
  "Manewada",
  "Laxmi Nagar",
];

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedAddresses: DeliveryAddress[];
  selectedAddressId: string;
  onSelectAddress: (address: DeliveryAddress) => void;
  onSaveAddress: (address: DeliveryAddress) => void;
  onRequestArea: (areaName: string) => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  savedAddresses,
  selectedAddressId,
  onSelectAddress,
  onSaveAddress,
  onRequestArea,
}) => {
  const [isAddingNew, setIsAddingNew] = useState(savedAddresses.length === 0);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);

  // Form State
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [houseBuilding, setHouseBuilding] = useState("");
  const [streetArea, setStreetArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [city, setCity] = useState("Nagpur");
  const [pincode, setPincode] = useState("440010");
  const [addressType, setAddressType] = useState<"Home" | "Work" | "Other">("Home");

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [areaUnserviceable, setAreaUnserviceable] = useState(false);

  if (!isOpen) return null;

  const handleStartAddNew = () => {
    setEditingAddressId(null);
    setFullName("");
    setMobileNumber("");
    setHouseBuilding("");
    setStreetArea("");
    setLandmark("");
    setCity("Nagpur");
    setPincode("440010");
    setAddressType("Home");
    setErrors({});
    setAreaUnserviceable(false);
    setIsAddingNew(true);
  };

  const handleStartEdit = (addr: DeliveryAddress, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingAddressId(addr.id);
    setFullName(addr.fullName);
    setMobileNumber(addr.mobileNumber);
    setHouseBuilding(addr.houseBuilding);
    setStreetArea(addr.streetArea);
    setLandmark(addr.landmark || "");
    setCity(addr.city);
    setPincode(addr.pincode);
    setAddressType(addr.type);
    setErrors({});
    setAreaUnserviceable(false);
    setIsAddingNew(true);
  };

  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    if (!fullName.trim()) errs.fullName = "Full name is required";

    const cleanMobile = mobileNumber.replace(/\D/g, "");
    if (!cleanMobile || cleanMobile.length !== 10) {
      errs.mobileNumber = "Enter a valid 10-digit mobile number";
    }

    if (!houseBuilding.trim()) errs.houseBuilding = "House / Building details required";
    if (!streetArea.trim()) errs.streetArea = "Street / Area is required";

    const cleanPincode = pincode.replace(/\D/g, "");
    if (!cleanPincode || cleanPincode.length !== 6) {
      errs.pincode = "Enter a valid 6-digit pincode";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Check if area is supported in Nagpur
    const isAreaSupported =
      city.toLowerCase().includes("nagpur") &&
      SUPPORTED_NAGPUR_AREAS.some((area) =>
        streetArea.toLowerCase().includes(area.toLowerCase()) ||
        landmark.toLowerCase().includes(area.toLowerCase()) ||
        area.toLowerCase().includes(streetArea.toLowerCase())
      );

    if (!isAreaSupported) {
      setAreaUnserviceable(true);
      return;
    }

    const newAddress: DeliveryAddress = {
      id: editingAddressId || `addr-${Date.now()}`,
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.trim(),
      houseBuilding: houseBuilding.trim(),
      streetArea: streetArea.trim(),
      landmark: landmark.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      type: addressType,
      isDefault: savedAddresses.length === 0,
    };

    onSaveAddress(newAddress);
    onSelectAddress(newAddress);
    setIsAddingNew(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-[2rem] w-full max-w-lg p-5 sm:p-7 shadow-2xl relative border border-gray-100 max-h-[90vh] flex flex-col animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#2e7d32] flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-gray-900">
                {isAddingNew
                  ? editingAddressId
                    ? "Edit Delivery Address"
                    : "Add Delivery Address"
                  : "Select Delivery Address"}
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                Nagpur Fresh Delivery Network
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {!isAddingNew ? (
            /* Saved Address List */
            <div className="space-y-3">
              {savedAddresses.map((addr) => {
                const isSelected = addr.id === selectedAddressId;
                return (
                  <div
                    key={addr.id}
                    onClick={() => {
                      onSelectAddress(addr);
                      onClose();
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                      isSelected
                        ? "border-[#2e7d32] bg-emerald-50/50 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {addr.type}
                        </span>
                        <h4 className="font-bold text-sm text-gray-900">
                          {addr.fullName}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleStartEdit(addr, e)}
                          className="text-xs text-[#2e7d32] hover:underline font-bold"
                        >
                          Edit
                        </button>
                        <span
                          className={`material-symbols-outlined text-xl ${
                            isSelected ? "text-[#2e7d32]" : "text-gray-300"
                          }`}
                        >
                          {isSelected
                            ? "check_circle"
                            : "radio_button_unchecked"}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 font-medium leading-relaxed">
                      {addr.houseBuilding}, {addr.streetArea}
                      {addr.landmark ? `, Near ${addr.landmark}` : ""}
                    </p>

                    <p className="text-xs text-gray-500 mt-1 font-semibold">
                      {addr.city} - {addr.pincode} • Ph: {addr.mobileNumber}
                    </p>
                  </div>
                );
              })}

              <button
                onClick={handleStartAddNew}
                className="w-full py-3.5 border-2 border-dashed border-emerald-600 text-[#2e7d32] rounded-2xl text-xs font-black hover:bg-emerald-50/50 transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">add</span>
                <span>+ ADD NEW DELIVERY ADDRESS</span>
              </button>
            </div>
          ) : (
            /* Address Form */
            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              {/* Type Pills */}
              <div>
                <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                  Address Type
                </label>
                <div className="flex gap-2">
                  {(["Home", "Work", "Other"] as const).map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setAddressType(type)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        addressType === type
                          ? "bg-[#2e7d32] text-white shadow-xs"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                  />
                  {errors.fullName && (
                    <p className="text-[10px] text-rose-500 font-bold mt-0.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                  />
                  {errors.mobileNumber && (
                    <p className="text-[10px] text-rose-500 font-bold mt-0.5">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              {/* House / Building */}
              <div>
                <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                  House / Flat / Building *
                </label>
                <input
                  type="text"
                  value={houseBuilding}
                  onChange={(e) => setHouseBuilding(e.target.value)}
                  placeholder="e.g. Flat 302, Royal Residency"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                />
                {errors.houseBuilding && (
                  <p className="text-[10px] text-rose-500 font-bold mt-0.5">
                    {errors.houseBuilding}
                  </p>
                )}
              </div>

              {/* Street / Area & Landmark */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                    Street / Area *
                  </label>
                  <input
                    type="text"
                    value={streetArea}
                    onChange={(e) => setStreetArea(e.target.value)}
                    placeholder="e.g. Dharampeth"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                  />
                  {errors.streetArea && (
                    <p className="text-[10px] text-rose-500 font-bold mt-0.5">
                      {errors.streetArea}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="e.g. Near Shankar Nagar Square"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                  />
                </div>
              </div>

              {/* City & Pincode */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400 block mb-1">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="440010"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#2e7d32]"
                  />
                  {errors.pincode && (
                    <p className="text-[10px] text-rose-500 font-bold mt-0.5">
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>

              {/* Area Unserviceable Alert */}
              {areaUnserviceable && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-xs space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 font-bold">
                    <span className="material-symbols-outlined text-base">
                      distance
                    </span>
                    <span>We're expanding to your area soon!</span>
                  </div>
                  <p className="text-gray-600 text-[11px]">
                    Upgrade Mandi currently delivers to Dharampeth, Khamla, Civil Lines, Gokulpeth, Ramdas Peth, Sadar, Wardha Road, and Mihan in Nagpur.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onRequestArea(streetArea || "Your Pincode");
                      setAreaUnserviceable(false);
                    }}
                    className="bg-[#ff9800] text-white px-3 py-1.5 rounded-xl font-extrabold text-[11px] shadow-xs"
                  >
                    Request Delivery in {streetArea || "this Area"}
                  </button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2">
                {savedAddresses.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsAddingNew(false)}
                    className="w-1/3 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-extrabold text-xs"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#2e7d32] text-white font-extrabold text-xs shadow-md hover:bg-[#256828] transition-colors"
                >
                  Save Address & Deliver Here
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
