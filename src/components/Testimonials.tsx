"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ramesh Kumar",
    business: "Super Market, Chennai",
    text: "Kassapos is very easy to use and the support team is excellent. It handles our bulk inventory effortlessly.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=150&h=150&fit=crop"
  },
  {
    name: "Saravanan",
    business: "Restaurant, Madurai",
    text: "Table billing and kitchen management is very useful for our restaurant. Fast and reliable system.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&h=150&fit=crop"
  },
  {
    name: "Priya",
    business: "Pharmacy, Trichy",
    text: "Medicine expiry alert and stock management is very helpful. Has made our daily operations smooth.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
  },
  {
    name: "Manikandan",
    business: "Mobile Shop, Coimbatore",
    text: "IMEI tracking and billing process is very fast. Highly recommend Kassapos for electronics retail.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Join thousands of happy businesses using Kassapos across India.
          </p>
        </div>

        <div className="flex flex-wrap md:flex-nowrap justify-center gap-6 pb-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-xl border border-slate-100 transition-shadow w-full md:w-1/4"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 font-medium italic mb-8 relative">
                <span className="absolute -top-4 -left-2 text-4xl text-primary-200 font-serif">"</span>
                {test.text}
                <span className="absolute -bottom-4 -right-2 text-4xl text-primary-200 font-serif">"</span>
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                  <img src={test.img} alt={test.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{test.name}</h4>
                  <p className="text-xs font-semibold text-primary-600">{test.business}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
