// File: src/components/TrekDetailsNagTibba.jsx
"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaMapMarkerAlt, FaPlusCircle, FaMountain, FaTag } from "react-icons/fa";

const formatCurrency = (amount) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
}).format(amount);

// This component receives all the trek data as props from the page.js file
export default function TrekDetailsNagTibba({ trekData, highlights, pickupLocations, addOns, witnessItems, includedItems }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="relative z-10 flex flex-col items-center justify-start min-h-screen px-4 py-24 text-white">
      <motion.header
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl w-full mx-auto mb-12 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold font-playfair mb-6 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-300 text-transparent bg-clip-text leading-tight md:leading-snug">
          {trekData.title}
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
          {trekData.subtitle}
        </p>
        <span className="block w-16 h-1 bg-amber-400 mt-5 mx-auto rounded" />
      </motion.header>

      {/* Highlights */}
      <section className="max-w-6xl w-full mx-auto grid gap-8 md:grid-cols-3 mb-16">
        {highlights.map((item, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: index % 2 === 0 ? 50 : -50, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.2 }} className="rounded-2xl p-8 flex flex-col items-center text-center shadow-lg bg-gradient-to-b from-black/50 via-black/30 to-black/50 hover:scale-[1.03] transition">
            <div className="mb-4 w-14 h-14 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 shadow-inner">{item.icon}</div>
            <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
            <p className="mt-2 text-slate-300 text-base">{item.description}</p>
          </motion.div>
        ))}
      </section>

      {trekData.pricingCards && (
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="max-w-6xl w-full mx-auto mb-16 px-4 text-left">
          <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-4 flex items-center gap-2"><FaTag /> Pricing</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {trekData.pricingCards.map((price) => (
              <div key={price.label} className="bg-black/40 rounded-xl p-5 text-center shadow-lg">
                <p className="text-sm font-semibold text-slate-200">{price.label}</p>
                <p className="text-2xl font-bold text-amber-400 mt-2">
                  <span className="line-through text-slate-400 mr-2">{formatCurrency(price.original)}</span>
                  <span>{formatCurrency(price.offer)}</span>
                </p>
                <p className="text-sm text-green-400 mt-1">Limited Time Offer</p>
                <p className="text-sm text-slate-300 mt-1">{price.unit}</p>
              </div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Pickup Locations */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="max-w-6xl w-full mx-auto mb-16 px-4 text-left">
        <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-4 flex items-center gap-2"><FaMapMarkerAlt /> {trekData.pickupHeading || "Pickup Locations"}</h2>
        <ul className="list-disc list-inside space-y-3 text-lg text-slate-300 leading-relaxed">
          {pickupLocations.map((item, index) => (
            <li key={index}><strong>{item.title}:</strong> {item.description}</li>
          ))}
        </ul>
      </motion.section>

      {/* Optional Add-Ons */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }} className="max-w-6xl w-full mx-auto mb-16 px-4 text-left">
        <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-4 flex items-center gap-2"><FaPlusCircle /> Optional Add-On Experiences</h2>
        <ul className="list-disc list-inside space-y-3 text-lg text-slate-300 leading-relaxed">
          {addOns.map((item, index) => (
            <li key={index}><strong>{item.title}:</strong> {item.description}</li>
          ))}
        </ul>
      </motion.section>

      {/* What You'll Witness */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} className="max-w-6xl w-full mx-auto mb-16 px-4 text-left">
        <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-4 flex items-center gap-2"><FaMountain /> What You'll Witness</h2>
        <ul className="list-disc list-inside space-y-3 text-lg text-slate-300 leading-relaxed">
          {witnessItems.map((item, index) => (<li key={index}>{item}</li>))}
        </ul>
      </motion.section>

      {/* What's Included */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }} className="max-w-6xl w-full mx-auto mb-16 px-4 text-left">
        <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-4">What's Included</h2>
        <ul className="list-disc list-inside space-y-3 text-lg text-slate-300 leading-relaxed">
          {includedItems.map((item, index) => (<li key={index}>{item}</li>))}
        </ul>
      </motion.section>

      {/* CTA */}
      <motion.footer initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6 }} className="text-center">
        <Link href="/#booking" className="inline-block bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-black font-semibold text-lg py-4 px-8 rounded shadow transition">
          Reserve Your Trek Now
        </Link>
        <p className="text-slate-400 text-sm mt-3">Limited slots available. Early booking is recommended.</p>
      </motion.footer>
    </article>
  );
}
