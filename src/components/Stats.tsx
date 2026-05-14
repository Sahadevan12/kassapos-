"use client";

import { motion, useInView, animate } from "framer-motion";
import { Users, Building2, HeadphonesIcon, Activity } from "lucide-react";
import { useEffect, useRef } from "react";

function AnimatedCounter({ 
  value, 
  suffix = "", 
  prefix = "", 
  decimals = 0,
  duration = 2
}: { 
  value: number; 
  suffix?: string; 
  prefix?: string; 
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (val) => {
          if (ref.current) {
            let formattedValue = "";
            if (decimals > 0) {
              formattedValue = val.toFixed(decimals);
            } else {
              formattedValue = Math.round(val).toLocaleString("en-IN");
            }
            ref.current.textContent = `${prefix}${formattedValue}${suffix}`;
          }
        }
      });
      return () => controls.stop();
    }
  }, [inView, value, suffix, prefix, decimals, duration]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}

export default function Stats() {
  const stats = [
    { 
      label: "Happy Businesses", 
      icon: <Building2 className="w-8 h-8 text-primary-500" />,
      counter: <AnimatedCounter value={10000} suffix="+" duration={2.5} />
    },
    { 
      label: "Support Team", 
      icon: <Users className="w-8 h-8 text-primary-500" />,
      counter: <AnimatedCounter value={50} suffix="+" duration={2} />
    },
    { 
      label: "Local Support", 
      icon: <HeadphonesIcon className="w-8 h-8 text-primary-500" />,
      counter: <AnimatedCounter value={24} suffix="/7" duration={1.5} />
    },
    { 
      label: "System Uptime", 
      icon: <Activity className="w-8 h-8 text-primary-500" />,
      counter: <AnimatedCounter value={99.9} suffix="%" decimals={1} duration={2} />
    },
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-100 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-primary-50 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl" 
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6, type: "spring", stiffness: 100 }}
              className="flex flex-col items-center justify-center text-center group"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-50 to-white border border-primary-100 shadow-sm flex items-center justify-center mb-5 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-primary-200 transition-all duration-300">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {stat.icon}
                </motion.div>
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">
                {stat.counter}
              </h3>
              <p className="text-sm md:text-base font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
