"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Is GST supported?",
    a: "Yes, our software is fully GST compliant. You can easily generate GST invoices with proper HSN codes and tax calculations in seconds.",
  },
  {
    q: "Can I use a barcode scanner?",
    a: "Absolutely. Kassapos supports all standard barcode scanners. You can scan products to add them to the bill instantly.",
  },
  {
    q: "Does it work offline?",
    a: "Yes, it works completely offline. Once you connect to the internet, it automatically syncs all your data to the secure cloud backup.",
  },
  {
    q: "Is training provided?",
    a: "Yes, we provide free training and installation. Our dedicated support team will guide you through the setup process.",
  },
  {
    q: "Do you have Tamil support?",
    a: "Yes, we offer full customer support in Tamil and English to ensure you have a smooth experience.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "border rounded-2xl overflow-hidden transition-all duration-300",
                openIdx === idx ? "border-primary-200 bg-primary-50/50" : "border-slate-200 hover:border-primary-100"
              )}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-slate-900 pr-8">{faq.q}</span>
                <div className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300",
                  openIdx === idx ? "bg-primary-600 text-white" : "bg-slate-100 text-slate-500"
                )}>
                  {openIdx === idx ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 pt-0 text-slate-600 font-medium leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
