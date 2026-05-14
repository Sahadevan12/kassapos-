"use client";

import { motion } from "framer-motion";
import { FileText, Barcode, PackageSearch, MessageSquare, Cloud, PieChart, Users, Settings, Receipt, CheckCircle, Database, Shield } from "lucide-react";

const features = [
  { name: "GST Billing", icon: FileText, desc: "Generate GST invoices in seconds with proper HSN codes." },
  { name: "Barcode Billing", icon: Barcode, desc: "Fast billing using integrated barcode scanners." },
  { name: "Inventory Management", icon: PackageSearch, desc: "Track stock in real-time & avoid out-of-stock situations." },
  { name: "WhatsApp Invoice", icon: MessageSquare, desc: "Send invoices directly to customers on WhatsApp." },
  { name: "Cloud Backup", icon: Cloud, desc: "Secure your data with automatic cloud backup." },
  { name: "Reports & Analytics", icon: PieChart, desc: "Daily, monthly & yearly business performance reports." },
  { name: "Customer Management", icon: Users, desc: "Track customer history & offer loyalty points." },
  { name: "Multi User Access", icon: Settings, desc: "Manage staff with role-based permissions." },
  { name: "Expense Tracking", icon: Receipt, desc: "Monitor daily business expenses easily." },
  { name: "Staff Management", icon: CheckCircle, desc: "Track staff attendance and performance." },
  { name: "Online/Offline Sync", icon: Database, desc: "Work offline and sync when internet is back." },
  { name: "100% Data Security", icon: Shield, desc: "Bank-level encryption for your business data." },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Powerful Features to Grow Your Business
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Everything you need to manage billing, inventory, and customers in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-primary-100 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <feat.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feat.name}</h3>
              <p className="text-slate-600 leading-relaxed text-sm font-medium">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
