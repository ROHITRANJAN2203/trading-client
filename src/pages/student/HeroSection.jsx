import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/course/search?query=${searchQuery}`);
    }
    setSearchQuery("");
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-900 py-32 px-4 text-center overflow-hidden">
      <div className="absolute inset-0 backdrop-blur-xl bg-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-emerald-500/10" />

      {/* ================= HERO ================= */}
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-2xl rounded-3xl px-8 py-4 mb-12 border border-white/40 shadow-2xl"
        >
          <Sparkles className="w-7 h-7 text-white" />
          <span className="text-white font-black text-xl tracking-wide">
            TRADING WITH ROHIT
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl lg:text-8xl font-black text-white mb-8 leading-tight"
        >
          Launch Your
          <span className="block bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Trading Success
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl lg:text-3xl text-white/90 font-semibold mb-16"
        >
          Trade Smarter with Rohit's Proven Strategies & Expert Mentorship
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <form onSubmit={searchHandler}>
            <div className="flex items-center h-20 bg-white/95 rounded-2xl shadow-xl">
              <Search className="ml-6 w-8 h-8 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trading courses, strategies..."
                className="flex-1 border-none bg-transparent text-xl font-semibold text-gray-900"
              />
              <Button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white mx-4 px-8 py-6 rounded-xl font-bold">
                Search
              </Button>
            </div>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col lg:flex-row justify-center items-center gap-8 mb-32"
        >
          <Button
            onClick={() => navigate("/courses")}
            className="group bg-white text-slate-900 rounded-full px-16 py-8 font-black text-xl shadow-2xl"
          >
            Explore 100+ Courses
            <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
          </Button>

          <Button
            onClick={() => navigate("/live-classes")}
            className="rounded-full px-16 py-8 text-xl font-bold
                       bg-gradient-to-r from-slate-900 to-blue-900
                       text-white shadow-xl hover:scale-105 transition"
          >
            Watch Live Trading
          </Button>
        </motion.div>
      </div>

      {/* ================= LEARNING IMPACT ================= */}
      <div className="relative py-28 px-4 bg-gradient-to-br from-blue-900/40 via-blue-800/30 to-slate-900/40">
        <div className="absolute inset-0 backdrop-blur-2xl" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-black text-white text-center mb-16"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Learning Impact
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { num: "500+", label: "Active Learners" },
              { num: "3,000+", label: "Hours Watched" },
              { num: "90%", label: "Career Growth Rate" },
              { num: "10+", label: "Countries Reached" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl py-10 bg-white/90 shadow-2xl text-center"
              >
                <h3 className="text-5xl font-black text-blue-600 mb-3">
                  {item.num}
                </h3>
                <p className="text-gray-800 font-semibold">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ================= TRADERS COMMUNITY ================= */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative py-28 px-4 
                   bg-gradient-to-br from-slate-900/90 via-emerald-900/40 to-slate-900/90"
      >
        <div className="absolute inset-0 bg-gradient-to-r 
                        from-emerald-500/10 via-transparent to-blue-500/10" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-10 py-3 rounded-full
                           bg-gradient-to-r from-indigo-500 to-purple-600
                           text-white font-black shadow-2xl border-2 border-white/30">
            TRADING WITH ROHIT
          </div>

          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
            Traders Community
          </h2>

          <p className="text-lg text-white/80 max-w-3xl mx-auto mb-16">
            Become a part of our{" "}
            <span className="text-emerald-400 italic font-semibold">
              Exclusive Traders' Community
            </span>{" "}
            and enjoy giveaways and member-only benefits.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-indigo-600/20 backdrop-blur-2xl rounded-3xl border-2 border-indigo-400/50 shadow-2xl p-10 max-w-2xl mx-auto"
          >
            <h3 className="text-2xl font-black text-white mb-10 drop-shadow-2xl tracking-wide bg-gradient-to-r from-white to-indigo-100 bg-clip-text">
              👉 Open an Account 
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { name: "Angel One", img: "/logos/angelone.png", link: "https://www.angelone.in", tag: "Fast & Trusted" },
                { name: "Zerodha", img: "/logos/image.png", link: "https://zerodha.com", tag: "India's Largest" },
                { name: "Delta Exchange", img: "/logos/delta.png", link: "https://delta.exchange", tag: "Crypto Derivatives" },
              ].map((b) => (
                <motion.a
                  key={b.name}
                  whileHover={{ scale: 1.08, rotateX: 5 }}
                  href={b.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-2xl py-12 flex flex-col items-center gap-4
                             bg-white/90 backdrop-blur-xl border-2 border-white/70 shadow-2xl
                             hover:bg-white hover:shadow-purple-500/30 hover:border-purple-400/80
                             hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/30 to-purple-400/30 
                                  opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-2xl" />
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 
                                    rounded-2xl flex items-center justify-center mb-4 shadow-2xl border-2 border-white/50">
                      <img src={b.img} alt={b.name} className="h-12 w-12 object-contain drop-shadow-xl filter brightness-110" />
                    </div>
                    <div className="text-xl font-black text-gray-900 drop-shadow-2xl mb-2 tracking-tight">
                      {b.name}
                    </div>
                    <div className="px-6 py-2 bg-gradient-to-r from-indigo-500/15 to-purple-500/15 
                                    text-indigo-700 font-bold text-sm rounded-xl border-2 border-indigo-200/50
                                    backdrop-blur-sm shadow-lg group-hover:bg-indigo-500/25 hover:text-white 
                                    transition-all duration-300">
                      {b.tag}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
