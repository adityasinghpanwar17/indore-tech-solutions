import { Globe, ShoppingCart, Camera, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Business Websites",
    desc: "Professional, fast-loading sites for Doctors, Clinics, and local offices.",
    icon: <Globe className="text-blue-600" />,
  },
  {
    title: "E-Commerce Stores",
    desc: "Complete online shops with inventory management. (Like Panwar & Sons).",
    icon: <ShoppingCart className="text-emerald-600" />,
  },
  {
    title: "Portfolio Sites",
    desc: "Premium galleries for Photographers and Artists. (Like Yash Photography).",
    icon: <Camera className="text-purple-600" />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-slate-900">
          Our Expert Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}