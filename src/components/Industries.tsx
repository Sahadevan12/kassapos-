"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Utensils, Pill, Smartphone, Coffee, Wrench, Scissors, Shirt, Tv, Apple } from "lucide-react";
import Link from "next/link";

const industries = [
  { name: "Supermarket", icon: ShoppingCart, desc: "Fast billing & inventory" },
  { name: "Restaurant", icon: Utensils, desc: "KOT & table management" },
  { name: "Pharmacy", icon: Pill, desc: "Expiry & batch tracking" },
  { name: "Mobile Shop", icon: Smartphone, desc: "IMEI tracking" },
  { name: "Bakery", icon: Coffee, desc: "Combo & recipe management" },
  { name: "Hardware", icon: Wrench, desc: "Bulk items & variants" },
  { name: "Spa & Salon", icon: Scissors, desc: "Appointments & billing" },
  { name: "Textile Shop", icon: Shirt, desc: "Size & color variants" },
  { name: "Electronics", icon: Tv, desc: "Serial no & warranty" },
  { name: "Grocery", icon: Apple, desc: "Barcode & scale integration" },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Perfect Billing Solution For Every Business
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Tailored features to manage your specific industry requirements with ease.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary-100 transition-all group flex flex-col items-center justify-between min-h-[220px]"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                <ind.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{ind.name}</h3>
                <p className="text-sm text-slate-500 mb-4 leading-snug">{ind.desc}</p>
              </div>
              <Link
                href="#contact"
                className="inline-block text-sm font-bold text-primary-600 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
              >
                Learn More →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
