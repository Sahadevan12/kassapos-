"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Basic",
    target: "Small Shops",
    features: [
      "GST Billing",
      "Barcode Support",
      "Inventory Management",
      "Basic Reports",
    ],
    missing: ["Multi User Access", "WhatsApp Invoice", "Advanced Reports", "Cloud Backup"],
    popular: false,
  },
  {
    name: "Standard",
    target: "Retail Stores",
    features: [
      "All Basic Features",
      "Multi User Access",
      "WhatsApp Invoice",
      "Advanced Reports",
    ],
    missing: ["Cloud Backup", "Multi Branch Management", "Priority Support"],
    popular: true,
  },
  {
    name: "Premium",
    target: "Multi Branch Businesses",
    features: [
      "All Standard Features",
      "Cloud Backup",
      "Multi Branch Management",
      "Priority Support",
    ],
    missing: [],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Simple Pricing Plans
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Choose the plan that best fits your business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={cn(
                "relative bg-white rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-2 flex flex-col",
                plan.popular 
                  ? "border-primary-500 shadow-[0_20px_40px_-15px_rgba(59,130,246,0.3)] shadow-primary-500/20 ring-1 ring-primary-500" 
                  : "border-slate-200 shadow-lg hover:shadow-xl hover:border-primary-200"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-accent-orange to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{plan.name}</h3>
                <p className="text-slate-500 font-medium text-sm mt-1">{plan.target}</p>
                <div className="mt-6">
                  <span className="text-3xl font-extrabold text-primary-600">Call for Offer</span>
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary-600 stroke-[3]" />
                    </div>
                    <span className="text-slate-700 font-medium text-sm">{feature}</span>
                  </div>
                ))}
                {plan.missing.map((feature, i) => (
                  <div key={`missing-${i}`} className="flex items-start gap-3 opacity-40">
                    <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="w-3 h-3 text-slate-500 stroke-[3]" />
                    </div>
                    <span className="text-slate-500 font-medium text-sm line-through">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href="#contact"
                className={cn(
                  "w-full py-3.5 rounded-xl font-bold text-center transition-all flex items-center justify-center gap-2",
                  plan.popular
                    ? "bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                )}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
