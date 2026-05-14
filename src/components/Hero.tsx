"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Play, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-hero-gradient">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary-200/40 blur-[100px]"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] rounded-full bg-accent-orange/10 blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100/80 border border-primary-200 text-primary-700 text-sm font-semibold mb-6">
              <Zap className="w-4 h-4 fill-primary-600" />
              <span>India's #1 Retail Billing Software</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-6"
            >
              Smart GST Billing Software for <span className="text-gradient">Modern Businesses</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 mb-8 font-medium leading-relaxed">
              Retail • Restaurant • Pharmacy • Mobile Shop • Supermarket
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="#demo"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-full text-base font-bold shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:-translate-y-0.5 transition-all flex items-center gap-2 group"
              >
                Book Free Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#video"
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-8 py-3.5 rounded-full text-base font-bold shadow-sm hover:shadow-md transition-all flex items-center gap-2 group"
              >
                <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3 h-3 text-primary-600 fill-primary-600 ml-0.5" />
                </div>
                Watch Video
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                { text: "GST Ready", icon: <ShieldCheck className="w-5 h-5 text-accent-green" /> },
                { text: "100% Secure", icon: <ShieldCheck className="w-5 h-5 text-primary-500" /> },
                { text: "Tamil Support", icon: <CheckCircle2 className="w-5 h-5 text-accent-orange" /> },
                { text: "Cloud Backup", icon: <CheckCircle2 className="w-5 h-5 text-primary-500" /> },
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  {badge.icon}
                  <span>{badge.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: 10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg lg:max-w-none perspective-1000"
          >
            <div className="relative rounded-2xl overflow-hidden glass-card p-2 md:p-4 rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                 <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-white">
                   <img src="/images/hero-pos.png" alt="POS Software Dashboard" className="object-cover w-full h-full" />
                 </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass-card p-4 rounded-xl flex items-center gap-4 shadow-xl z-20"
            >
              <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-accent-green" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Easy Billing</p>
                <p className="text-xs text-slate-500">Under 10 seconds</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -right-6 glass-card p-4 rounded-xl flex items-center gap-4 shadow-xl z-20"
            >
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-600 fill-primary-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Live Sync</p>
                <p className="text-xs text-slate-500">Cloud backup active</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
