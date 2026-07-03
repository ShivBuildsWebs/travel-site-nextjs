// src/components/BookingForm.jsx
"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Link from "next/link";
import { FaPhone, FaWhatsapp } from "react-icons/fa";
import { saveBooking } from "@/app/actions"; // Import our new server action

const CONTACT_LINKS = {
  phone: "tel:+918160907803",
  whatsapp: "https://wa.me/919879647742",
};

const PICKUP_OPTIONS = [
  { value: "Dehradun Pickup", label: "Dehradun Pickup (+₹5,000)", cost: 5000 },
  { value: "Ontar Pickup", label: "Ontar Pickup (Included)", cost: 0 },
];

const GROUP_PRICE_TIERS = [
  {
    value: "small",
    label: "1–9 People",
    original: 4999,
    offer: 4499,
    unit: "Per Person",
    appliesTo: (people) => people < 10,
  },
  {
    value: "medium",
    label: "10–20 People",
    original: 3999,
    offer: 3499,
    unit: "Per Person",
    appliesTo: (people) => people >= 10 && people <= 20,
  },
  {
    value: "large",
    label: "21+ People",
    original: 2999,
    offer: 2499,
    unit: "Per Person",
    appliesTo: (people) => people > 20,
  },
];

const PEOPLE_TIER_OPTIONS = [
  { value: "small", label: "1–9 people", count: 8 },
  { value: "medium", label: "10–20 people", count: 10 },
  { value: "large", label: "21+ people", count: 21 },
];

const ACCOMMODATION_ADDONS = [
  {
    value: "Premium Stay",
    label: "Premium Stay",
    cost: 1499,
    unit: "per night",
    costMode: "perNight",
    description: "Food + Comfortable Residence (Guest House / Penthouse Style Stay)",
  },
  {
    value: "Open Sky Camping",
    label: "Open Sky Camping",
    cost: 2499,
    unit: "per night",
    costMode: "perNight",
    description: "Open Sky Tent Camping Experience",
  },
];

const TREK_DATA = {
  "Ontar → Nag Tibba Trek": {
    days: 3,
    priceMode: "groupPerDay",
    priceTiers: GROUP_PRICE_TIERS,
    pickups: PICKUP_OPTIONS,
    addons: [
      { value: "Horse for Bags", label: "Horse for Bags", cost: 5000, unit: "one-time" },
      { value: "Horse for Person", label: "Horse Ride for Person", cost: 7000, unit: "one-time" },
      { value: "Birthata", label: "Birthata Extension", cost: 2000, unit: "one-time" },
      { value: "Devalsari", label: "Devalsari Extension", cost: 1500, unit: "one-time" },
      ...ACCOMMODATION_ADDONS,
    ],
  },
  "Ontar → Ghorapa Trek": {
    days: 1,
    priceMode: "single",
    price: { original: 6499, offer: 5499, unit: "Per Person" },
    pickups: PICKUP_OPTIONS,
    addons: ACCOMMODATION_ADDONS,
  },
  "Ontar → Jhandi Trek": {
    days: 1,
    quoteOnly: true,
    pickups: PICKUP_OPTIONS,
    addons: ACCOMMODATION_ADDONS,
  },
  "Ontar → Lunshu Trek": {
    days: 1,
    quoteOnly: true,
    pickups: PICKUP_OPTIONS,
    addons: ACCOMMODATION_ADDONS,
  },
  "Ontar → Kana Top Trek": {
    days: 1,
    quoteOnly: true,
    pickups: PICKUP_OPTIONS,
    addons: ACCOMMODATION_ADDONS,
  },
};

const formatCurrency = (amount) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
}).format(amount);

const getGroupPriceTier = (people) => {
  const groupSize = Number(people) || 1;
  return GROUP_PRICE_TIERS.find((tier) => tier.appliesTo(groupSize)) || GROUP_PRICE_TIERS[0];
};

const getPeopleTier = (people) => {
  const groupSize = Number(people) || 1;
  if (groupSize < 10) return "small";
  if (groupSize <= 20) return "medium";
  return "large";
};

const getAccommodationNights = (trekData) => Math.max((trekData?.days || 1) - 1, 1);
const GST_RATE = 0.18;

export default function BookingForm() {
  const [formData, setFormData] = useState({ trek: "", pickup: "", addons: [], date: null, people: 1, days: 1, group: "", name: "", email: "", phone: "" });
  const [peopleTier, setPeopleTier] = useState("small");
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const selectedTrekData = useMemo(() => TREK_DATA[formData.trek] || null, [formData.trek]);
  const selectedTier = useMemo(() => getGroupPriceTier(formData.people), [formData.people]);
  const days = Math.max(Number(formData.days) || 1, 1);

  const { subtotal, gstAmount, totalCost, endDate, unitPrice, baseTrekCost } = useMemo(() => {
    if (!selectedTrekData) return { subtotal: 0, gstAmount: 0, totalCost: 0, endDate: null, unitPrice: 0, baseTrekCost: 0 };
    if (selectedTrekData.quoteOnly) {
      return { subtotal: null, gstAmount: null, totalCost: null, endDate: formData.date ? new Date(formData.date) : null, unitPrice: 0, baseTrekCost: 0 };
    }

    const people = Number(formData.people) || 1;
    const nights = getAccommodationNights(selectedTrekData);
    const priceTier = selectedTrekData.priceMode === "groupPerDay"
      ? getGroupPriceTier(people)
      : null;
    const unitPrice = selectedTrekData.priceMode === "groupPerDay"
      ? priceTier.offer
      : selectedTrekData.price.offer;

    const baseTrekCost = unitPrice * people * days;

    let subtotal = baseTrekCost;
    const pickupData = selectedTrekData.pickups.find((p) => p.value === formData.pickup);
    if (pickupData) subtotal += pickupData.cost;
    formData.addons.forEach((val) => {
      const addonData = selectedTrekData.addons.find((a) => a.value === val);
      if (addonData) subtotal += addonData.costMode === "perNight" ? addonData.cost * nights : addonData.cost;
    });

    const gstAmount = Math.round(subtotal * GST_RATE);
    const total = subtotal + gstAmount;

    let end = formData.date ? new Date(formData.date) : null;
    if (end) end.setDate(end.getDate() + selectedTrekData.days - 1);
    return { subtotal, gstAmount, totalCost: total, endDate: end, unitPrice, baseTrekCost };
  }, [formData, selectedTrekData]);

  const jsonLd = useMemo(() => { /* ... jsonLd logic ... */ }, [selectedTrekData, formData.trek]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "trek") {
      setFormData((prev) => ({ ...prev, trek: value, pickup: "", addons: [] }));
      return;
    }

    if (name === "people") {
      const nextValue = value === "" ? "" : Math.max(1, Number(value));
      setFormData((prev) => ({ ...prev, people: nextValue }));
      setPeopleTier(getPeopleTier(nextValue));
      return;
    }

    if (name === "days") {
      const nextValue = value === "" ? "" : Math.max(1, Number(value));
      setFormData((prev) => ({ ...prev, days: nextValue }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePeopleTierChange = (e) => {
    const nextTier = e.target.value;
    const selectedOption = PEOPLE_TIER_OPTIONS.find((option) => option.value === nextTier);
    setPeopleTier(nextTier);
    setFormData((prev) => ({ ...prev, people: selectedOption?.count ?? 8 }));
  };

  const handleAddonChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({ ...prev, addons: checked ? [...prev.addons, value] : prev.addons.filter((a) => a !== value) }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    if (!agree) {
      alert("Please accept the Terms & Conditions and Privacy Policy.");
      return;
    }
    setIsSubmitting(true);
    setFormMessage("");

    const formElement = event.currentTarget;
    const formDataForAction = new FormData(formElement);
    formDataForAction.append("addons", JSON.stringify(formData.addons));
    formDataForAction.append("totalCost", selectedTrekData?.quoteOnly ? "Quote Available on Request" : formatCurrency(totalCost));
    formDataForAction.append("date", formData.date ? formData.date.toISOString().split("T")[0] : "");

    const result = await saveBooking(formDataForAction);

    if (result.success) {
      setSubmitted(true);
    } else {
      setFormMessage(result.message || "An unknown error occurred.");
    }
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <section className="relative z-20 w-full py-20 text-white text-center">
        <motion.h2 initial={{opacity: 0}} animate={{opacity: 1}} className="text-3xl font-bold text-amber-400">
          Thank You for Your Booking Request!
        </motion.h2>
        <motion.p initial={{opacity: 0}} animate={{opacity: 1, transition: {delay: 0.5}}} className="mt-4 text-slate-300 max-w-2xl mx-auto">
          We have received your submission and will contact you shortly to confirm the details.
        </motion.p>
      </section>
    );
  }

  return (
    <section id="booking" className="relative z-20 w-full py-20 text-white">
      {/* ... jsonld script and headings ... */}
      <div className="max-w-3xl mx-auto px-4">
        {/* ... motion h2 and p tags ... */}
        <form onSubmit={handleFormSubmit} className="grid gap-6 bg-black/50 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-lg">
          <select name="trek" value={formData.trek} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded w-full" required>
            <option value="">Select Trek</option>
            {Object.keys(TREK_DATA).map((trekName) => (<option key={trekName} value={trekName}>{trekName}</option>))}
          </select>
          {selectedTrekData && (
            <>
              {selectedTrekData.quoteOnly ? (
                <div className="bg-slate-900 p-4 rounded text-center">
                  <p className="text-lg font-semibold text-slate-200">Quote Available on Request</p>
                  <p className="text-sm text-slate-300 mt-2">Please contact us via phone or WhatsApp for pricing.</p>
                  <div className="mt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <a href={CONTACT_LINKS.phone} className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold py-2 px-4 rounded shadow transition">
                      <FaPhone aria-hidden="true" />
                      Call
                    </a>
                    <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-white hover:bg-white hover:text-black font-semibold py-2 px-4 rounded shadow transition">
                      <FaWhatsapp aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  {selectedTrekData.priceMode === "groupPerDay" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {selectedTrekData.priceTiers.map((tier) => (
                        <div key={tier.label} className="bg-slate-900 p-4 rounded text-center">
                          <p className="text-sm font-semibold text-slate-200">{tier.label}</p>
                          <p className="text-xl font-bold text-amber-400 mt-2">
                            <span className="line-through text-slate-400 mr-2">{formatCurrency(tier.original)}</span>
                            <span>{formatCurrency(tier.offer)}</span>
                          </p>
                          <p className="text-sm text-green-400 mt-1">Limited Time Offer</p>
                          <p className="text-xs text-slate-400 mt-1">{tier.unit}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="bg-slate-900 p-4 rounded text-center">
                    <p className="text-lg font-semibold text-slate-200">{selectedTrekData.priceMode === "groupPerDay" ? "Selected Price:" : "Price per person:"}</p>
                    <p className="text-2xl font-bold text-amber-400">
                      <span className="line-through text-slate-400 mr-2">
                        {formatCurrency(selectedTrekData.priceMode === "groupPerDay" ? selectedTier.original : selectedTrekData.price.original)}
                      </span>
                      <span>{formatCurrency(selectedTrekData.priceMode === "groupPerDay" ? selectedTier.offer : selectedTrekData.price.offer)}</span>
                    </p>
                    <p className="text-sm text-green-400 mt-1">Limited Time Offer</p>
                    <p className="text-xs text-slate-400 mt-1">{selectedTrekData.priceMode === "groupPerDay" ? selectedTier.unit : selectedTrekData.price.unit}</p>
                    {selectedTrekData.priceMode === "groupPerDay" && (
                      <p className="mt-2 text-sm text-slate-400">
                        Group size selected: <span className="text-amber-400">{selectedTier.label}</span>
                      </p>
                    )}
                  </div>
                </>
              )}
              <select name="pickup" value={formData.pickup} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded w-full" required>
                  <option value="">Select Pickup Location</option>
                  {selectedTrekData.pickups.map((loc) => (<option key={loc.value} value={loc.value}>{loc.label}</option>))}
              </select>
              <div>
                <p className="text-slate-300 mb-2 font-semibold">Optional Add-ons:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedTrekData.addons.map((addon) => (
                    <label key={addon.value} className="flex items-start gap-2 bg-slate-700 p-2 rounded cursor-pointer hover:bg-slate-600 transition">
                      <input type="checkbox" name="addons-checkbox" value={addon.value} checked={formData.addons.includes(addon.value)} onChange={handleAddonChange} className="accent-amber-500 w-4 h-4 mt-1" />
                      <span>
                        <span className="block">{addon.label} ({formatCurrency(addon.cost)} {addon.unit})</span>
                        {addon.description && <span className="block text-xs text-slate-300 mt-1">{addon.description}</span>}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-slate-300 mb-2 font-semibold">Select Start Date:</p>
                <DatePicker selected={formData.date} onChange={(date) => setFormData((prev) => ({ ...prev, date }))} minDate={new Date()} placeholderText="Click to Choose a Date" className="bg-slate-800 text-slate-100 p-3 rounded w-full cursor-pointer" required />
                {endDate && (<p className="mt-2 text-slate-400">Duration: <span className="text-amber-400">{formData.date?.toLocaleDateString()} to {endDate.toLocaleDateString()}</span></p>)}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block font-semibold">Group size</span>
                  <select value={peopleTier} onChange={handlePeopleTierChange} className="bg-slate-800 text-slate-100 p-3 rounded w-full">
                    {PEOPLE_TIER_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block font-semibold">Exact number of travelers</span>
                  <input type="number" name="people" min="1" value={formData.people} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded w-full" placeholder="Enter number" required />
                </label>
              </div>
              <label className="text-sm text-slate-300">
                <span className="mb-2 block font-semibold">How many days do you want to stay?</span>
                <input type="number" name="days" min="1" value={formData.days} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded w-full" placeholder="Enter days" required />
              </label>
              <select name="group" value={formData.group} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded" required>
                  <option value="">Select Group Type</option>
                  <option value="Family">Family</option><option value="Couples">Couples</option><option value="Friends">Friends</option><option value="Corporate">Corporate</option>
              </select>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded" placeholder="Full Name" required autoComplete="name" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded" placeholder="Email Address" required autoComplete="email" />
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="bg-slate-800 text-slate-100 p-3 rounded" placeholder="Phone Number" required autoComplete="tel" />
              <div className="bg-slate-900 p-4 rounded text-center space-y-2">
                  <p className="text-lg font-semibold text-slate-200">Estimated Total:</p>
                  {selectedTrekData.quoteOnly ? (
                    <p className="text-3xl font-bold text-green-400">Quote Available on Request</p>
                  ) : (
                    <>
                      <p className="text-sm text-slate-400">
                        Base price: {formatCurrency(unitPrice)} × {formData.people || 1} traveler{(formData.people || 1) > 1 ? "s" : ""} × {days} day{days > 1 ? "s" : ""} = {formatCurrency(baseTrekCost)}
                      </p>
                      <p className="text-sm text-slate-400">Subtotal: {formatCurrency(subtotal)}</p>
                      <p className="text-sm text-slate-400">GST (18%): {formatCurrency(gstAmount)}</p>
                      <p className="text-3xl font-bold text-green-400">{formatCurrency(totalCost)}</p>
                    </>
                  )}
              </div>
              <label className="flex items-center gap-2 text-slate-300 text-sm">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="accent-amber-500 w-4 h-4" required />
                I agree to the <Link href="/terms" className="underline hover:text-amber-400">Terms & Conditions</Link> and <Link href="/privacy-policy" className="underline hover:text-amber-400">Privacy Policy</Link>.
              </label>
              <button type="submit" disabled={!agree || isSubmitting} className={(agree && !isSubmitting ? "bg-amber-500 hover:bg-amber-600" : "bg-slate-600 cursor-not-allowed") + " text-black font-semibold py-3 px-6 rounded shadow-lg transition text-lg"}>
                {isSubmitting ? "Submitting..." : "Submit Booking Request"}
              </button>
              {formMessage && <p className="text-red-500 text-center mt-2">{formMessage}</p>}
            </>
          )}
        </form>
      </div>
    </section>
  );
}
