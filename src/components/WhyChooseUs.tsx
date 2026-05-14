"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MonitorPlay } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function WhyChooseUs() {
  const points = [
    "Local Chennai Support",
    "Quick Installation",
    "Affordable Pricing",
    "Tamil Training Provided",
    "Free Demo & Consultation",
    "User Friendly Interface",
    "Regular Updates",
    "Dedicated Support Team",
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Demo Video Section */}
        <div className="mb-32 relative max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">See Kassapos in Action</h2>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
              Watch how our smart billing software simplifies your daily operations.
            </p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden glass-card aspect-video border-4 border-white shadow-2xl group cursor-pointer"
          >
            <div className="absolute inset-0 bg-slate-200">
               <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1600&h=900" alt="Software Demo" className="w-full h-full object-cover opacity-80" />
            </div>
            <div className="absolute inset-0 bg-primary-900/20 group-hover:bg-primary-900/10 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <MonitorPlay className="w-10 h-10 md:w-12 md:h-12 text-primary-600 ml-1" />
              </div>
            </div>

            {/* Floating Tamil Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -top-4 md:right-8 md:-top-8 w-32 h-32 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center border-4 border-white shadow-xl rotate-12"
            >
              <span className="text-primary-800 font-black text-center leading-tight">
                தமிழில்<br/>DEMO<br/>AVAILABLE
              </span>
            </motion.div>
          </motion.div>
          
          <div className="mt-10 flex justify-center">
            <Link
              href="#demo"
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-bold shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-1 transition-all"
            >
              Schedule Live Demo
            </Link>
          </div>
        </div>

        {/* Why Choose Us Split */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              Why Choose Kassapos?
            </h2>
            <p className="text-lg text-slate-600 font-medium mb-10">
              We understand your business. And we provide the right billing solution for you!
            </p>

            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="font-semibold text-slate-700">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto rounded-[2rem] overflow-hidden bg-primary-50">
              <div className="absolute inset-0 flex items-center justify-center bg-white">
                <img src="/images/support-team.png" alt="Support Team" className="object-cover w-full h-full rounded-[2rem]" />
              </div>
            </div>
            
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 md:-left-16 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 w-64"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-accent-green/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-accent-green" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Expert Support</h4>
                  <p className="text-xs font-medium text-slate-500">Always ready to help</p>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent-green w-full"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
