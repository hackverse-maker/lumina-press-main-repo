"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Lock, ShoppingCart } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { books } from "@/lib/data";
import { useRouter } from "next/navigation";

const features = [
  {
    title: "Secure Charging Mode",
    description: "Military-grade encryption protects every charge session",
    icon: Shield,
  },
  {
    title: "User Control Button",
    description: "Complete control over data flow and charging parameters",
    icon: Zap,
  },
  {
    title: "Guard Against Cyber Attacks",
    description: "Real-time threat detection and automatic protection",
    icon: Lock,
  },
];

export default function TechPage() {
  const router = useRouter();
  const { addToCart, cart, setIsCartOpen } = useAppState();
  const cyberCable = books.find(b => b.id === "cyber-cable");
  const isInCart = cart.some(item => item.id === "cyber-cable");

  const handleAddToCart = () => {
    if (!isInCart) {
      addToCart(cyberCable!);
      setIsCartOpen(true);
    } else {
      setIsCartOpen(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      {/* Innovation & Security Section */}
      <section className="relative py-20 md:py-32 px-4 bg-white">
        <div className="container-tight">
          <div className="space-y-6 text-center max-w-3xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-black tracking-tighter text-[#1a1a1a] leading-[1.1] uppercase"
            >
              Innovation &<br className="hidden sm:block" /> Security
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light"
            >
              Bridging the gap between timeless wisdom and modern hardware-level protection.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Cyber Cable Showcase Section */}
      <section className="relative py-20 md:py-32 px-4 overflow-hidden bg-[#0B121E]">
        {/* Background Digital Grid */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #00CFFF 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="container-tight relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-32 items-center">
            
            {/* LEFT SIDE: Image and Buttons */}
            <div className="flex flex-col gap-12 order-2 md:order-1 items-center md:items-start">
              
              {/* PRODUCT IMAGE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative w-full max-w-[450px]"
              >
                <div className="relative group">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-[#00CFFF]/20 blur-[80px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
                  
                  <img
                    src="/images/cablepost.jpg.jpeg"
                    alt="Cyber Cable"
                    loading="lazy"
                    className="relative z-10 w-full h-auto object-contain filter drop-shadow-[0_0_50px_rgba(0,207,255,0.3)] transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Status Pulse on Connector */}
                  <motion.div
                    animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-[48%] left-[50%] w-4 h-4 bg-[#00CFFF] rounded-full blur-[10px] z-20"
                  />
                </div>
              </motion.div>

              {/* BUTTONS AREA */}
              <div className="flex flex-wrap gap-4 justify-center md:justify-start w-full">
                <button 
                  onClick={() => router.push('/products/cyber-cable')}
                  className="group relative px-8 py-4 rounded-xl border-2 border-white/10 text-white font-bold text-base transition-all duration-300 hover:bg-[#00CFFF] hover:border-[#00CFFF] hover:text-black w-full sm:w-auto"
                >
                  Learn More
                </button>

                <button 
                  onClick={handleAddToCart}
                  className="group relative px-8 py-4 rounded-xl bg-white text-black font-black text-base transition-all duration-300 hover:bg-[#00CFFF] hover:text-black hover:shadow-glow flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{isInCart ? "In Cart" : "Add to Cart"}</span>
                </button>
              </div>
            </div>

            {/* RIGHT SIDE: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-10 order-1 md:order-2"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em]">
                  <span className="h-2 w-2 rounded-full bg-[#00CFFF] shrink-0" />
                  <span>Hardware Security</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-sans font-black leading-[1.1] text-white tracking-tighter">
                  Twelve Lords <br/>Cyber Cable
                </h2>
              </div>

              <div className="space-y-8">
                <p className="text-xl md:text-2xl font-bold text-white leading-tight">
                  Secure Charging. Controlled Data. <br/><span className="text-white/60">Total Protection.</span>
                </p>

                <p className="text-white/70 leading-relaxed text-lg font-medium max-w-xl">
                  Our team of engineers developed the Cyber Cable to eliminate "Juice Jacking" and data theft at the physical layer. By hardware-enforcing a charge-only default, we ensure your privacy is never compromised in public charging environments.
                </p>
              </div>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/5">
                 <div className="space-y-3">
                   <div className="flex items-center gap-2 text-white font-bold text-sm">
                     <Lock className="w-4 h-4 text-[#00CFFF]" />
                     <span>HID Protection</span>
                   </div>
                   <p className="text-xs text-white/50 leading-relaxed">Blocks malicious keyboard injection attacks via USB.</p>
                 </div>
                 <div className="space-y-3">
                   <div className="flex items-center gap-2 text-white font-bold text-sm">
                     <Zap className="w-4 h-4 text-[#00CFFF]" />
                     <span>60W Fast Charge</span>
                   </div>
                   <p className="text-xs text-white/50 leading-relaxed">High-speed power delivery without security compromise.</p>
                 </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Cable Features Section */}
      <section className="relative py-16 md:py-24 px-4 bg-[#FAF9F6]">
        <div className="container-tight">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-6 md:p-8 rounded-2xl bg-card border border-border transition-all duration-300"
              >
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="h-14 w-14 rounded-xl bg-gradient-accent/20 flex items-center justify-center mb-4 transition-colors duration-300"
                >
                  <feature.icon className="h-7 w-7 text-accent" />
                </motion.div>

                <h3 className="text-lg md:text-xl font-display font-bold text-foreground mb-2 transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
