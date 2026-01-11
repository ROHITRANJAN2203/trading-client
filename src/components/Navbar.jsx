import { Menu, School, User, BookOpen, Settings, LogOut, Home, GraduationCap, Sun, Moon } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Link, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const logoutHandler = async () => {
    await logoutUser();
    setIsMobileOpen(false);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "User logged out successfully!");
      navigate("/login");
    }
  }, [isSuccess, data, navigate]);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <>
      {/* Clean Modern Navbar - No Background */}
      <div className={`h-16 ${
        isDark 
          ? 'backdrop-blur-xl border-b-slate-200/30' 
          : 'backdrop-blur-xl border-b-gray-200/50'
      } fixed top-0 left-0 right-0 z-50`}>
        
        {/* Desktop Navbar */}
        <div className="max-w-7xl mx-auto hidden md:flex justify-between items-center gap-10 h-full px-6">
          
          {/* Logo Section */}
          <motion.div 
            className={`flex items-center gap-2 p-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
              isDark 
                ? 'bg-slate-800/80 backdrop-blur-xl border border-slate-600/50 hover:bg-slate-700/90' 
                : 'bg-white/90 backdrop-blur-xl border border-white/60 hover:bg-white/100'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg border-2 border-white/40 w-12 h-12 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white drop-shadow-md">
                <path d="M3 21V9c0-1.1.9-2 2-2h3v8h8V7h3c1.1 0 2 .9 2 2v12m-12 0v-4h10v4m-10 0h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5 7V4c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v3m10 0V4c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v3m-12 0h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="7" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                <circle cx="15" cy="7" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <Link to="/" className={`font-black text-xl tracking-tight drop-shadow-md ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              TRADING WITH ROHIT
            </Link>
          </motion.div>

          {/* Desktop Actions */}
          <div className="flex items-center gap-4">
            <AnimatePresence>
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.div 
                      className={`flex items-center gap-3 p-4 rounded-3xl shadow-xl cursor-pointer hover:shadow-2xl backdrop-blur-xl transition-all duration-300 border hover:scale-105 ${
                        isDark 
                          ? 'bg-slate-800/70 border-slate-600/50 hover:bg-slate-700/90' 
                          : 'bg-white/90 border-white/50 hover:bg-white/100'
                      }`}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Avatar className="h-14 w-14 border-4 shadow-2xl">
                        <AvatarImage
                          src={user?.photoUrl || "https://github.com/shadcn.png"}
                          alt={user?.name || "@user"}
                          className="object-cover rounded-3xl"
                        />
                        <AvatarFallback className={`text-white font-black text-xl border-4 border-white/40 shadow-2xl flex items-center justify-center h-full w-full ${
                          isDark 
                            ? 'bg-gradient-to-br from-slate-700 to-slate-800' 
                            : 'bg-gradient-to-br from-blue-500 to-blue-700'
                        }`}>
                          {user?.name?.slice(0, 2).toUpperCase() || "UR"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="hidden lg:flex flex-col min-w-0">
                        <span className={`font-bold text-base truncate ${
                          isDark ? 'text-white drop-shadow-lg' : 'text-gray-900'
                        }`}>
                          {user?.name || "User"}
                        </span>
                        <span className={`text-sm font-bold px-3 py-1 rounded-full capitalize backdrop-blur-sm ${
                          isDark 
                            ? 'text-slate-300 bg-slate-700/60 border border-slate-500/50' 
                            : 'text-gray-800 bg-white/80 border border-white/60'
                        }`}>
                          {user?.role || "Student"}
                        </span>
                      </div>
                    </motion.div>
                  </DropdownMenuTrigger>
                  
                  <DropdownMenuContent className={`w-80 p-2 shadow-2xl backdrop-blur-3xl rounded-3xl mr-2 border-2 ${
                    isDark 
                      ? 'bg-slate-800/95 border-slate-600/60 shadow-slate-500/30' 
                      : 'bg-white/98 border-white/70 shadow-lg'
                  }`}>
                    {/* Header */}
                    <div className={`p-6 rounded-3xl shadow-xl backdrop-blur-xl mb-4 ${
                      isDark 
                        ? 'bg-gradient-to-br from-slate-700/80 to-slate-800/80 border-2 border-slate-500/50' 
                        : 'bg-gradient-to-br from-white/95 to-gray-50/95 border-2 border-white/60'
                    }`}>
                      <DropdownMenuLabel className={`font-black text-2xl drop-shadow-lg ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        My Account
                      </DropdownMenuLabel>
                    </div>
                    <DropdownMenuSeparator className="my-3 h-px bg-gradient-to-r from-gray-300 to-gray-500 shadow-inner" />
                    
                    {/* Menu Items */}
                    <DropdownMenuGroup className="space-y-2">
                      <DropdownMenuItem className={`p-4 rounded-2xl hover:shadow-md backdrop-blur-xl border hover:border-blue-400/50 group transition-all duration-200 ${
                        isDark ? 'hover:bg-slate-700/60' : 'hover:bg-blue-50/80'
                      }`}>
                        <Link to="/my-learning" className="flex items-center gap-4 w-full font-bold group-hover:text-blue-500">
                          <div className="p-3 bg-blue-500/20 rounded-xl group-hover:bg-blue-500/40 backdrop-blur-sm border border-blue-400/30 transition-all shrink-0">
                            <BookOpen size={22} className="text-blue-400 shrink-0" />
                          </div>
                          <span>My Learning</span>
                        </Link>
                      </DropdownMenuItem>
                      
                      <DropdownMenuItem className={`p-4 rounded-2xl hover:shadow-md backdrop-blur-xl border hover:border-purple-400/50 group transition-all duration-200 ${
                        isDark ? 'hover:bg-slate-700/60' : 'hover:bg-purple-50/80'
                      }`}>
                        <Link to="/profile" className="flex items-center gap-4 w-full font-bold group-hover:text-purple-600">
                          <div className="p-3 bg-purple-500/20 rounded-xl group-hover:bg-purple-500/40 backdrop-blur-sm border border-purple-400/30 transition-all shrink-0">
                            <User size={22} className="text-purple-400 shrink-0" />
                          </div>
                          <span>Edit Profile</span>
                        </Link>
                      </DropdownMenuItem>
                      
                      <DropdownMenuItem 
                        onClick={logoutHandler}
                        className={`p-4 rounded-2xl font-bold backdrop-blur-xl border hover:border-red-400/50 group transition-all duration-200 ${
                          isDark 
                            ? 'text-red-300 hover:bg-slate-700/60 hover:text-red-200' 
                            : 'text-red-700 hover:bg-red-50/80 hover:text-red-800'
                        }`}
                      >
                        <div className="flex items-center gap-4 w-full">
                          <div className="p-3 bg-red-500/20 rounded-xl group-hover:bg-red-500/40 backdrop-blur-sm border border-red-400/30 transition-all shrink-0">
                            <LogOut size={22} className="text-red-400 shrink-0" />
                          </div>
                          <span>Log Out</span>
                        </div>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    
                    {/* Instructor Dashboard */}
                    {user?.role === "instructor" && (
                      <>
                        <DropdownMenuSeparator className="my-3 h-px bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-inner" />
                        <DropdownMenuItem className={`p-6 rounded-3xl font-black shadow-2xl backdrop-blur-xl border-2 mx-1 transition-all duration-200 hover:scale-105 hover:shadow-emerald-500/40 ${
                          isDark 
                            ? 'bg-gradient-to-r from-emerald-600/70 to-slate-600/70 border-emerald-400/60 text-white shadow-emerald-500/30' 
                            : 'bg-gradient-to-r from-emerald-500/80 to-gray-100/80 border-emerald-300/70 text-gray-900 shadow-emerald-400/30'
                        }`}>
                          <Link to="/admin/dashboard" className="flex items-center gap-4 w-full">
                            <div className="p-4 bg-emerald-500/30 rounded-2xl border-2 border-emerald-400/50 shadow-lg shrink-0">
                              <GraduationCap size={26} className="text-white drop-shadow-lg" />
                            </div>
                            <span>Instructor Dashboard</span>
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <motion.div 
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, staggerChildren: 0.1 }}
                >
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <Button 
                      variant="outline" 
                      onClick={() => navigate("/login")}
                      className={`backdrop-blur-xl shadow-xl rounded-3xl px-10 py-3 font-bold border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                        isDark 
                          ? 'bg-slate-800/60 border-slate-500/60 hover:bg-slate-700/80 text-white hover:text-white' 
                          : 'bg-white/95 border-gray-300/70 hover:bg-white hover:border-gray-400/80 text-gray-900'
                      }`}
                    >
                      Login
                    </Button>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <Button 
                      onClick={() => navigate("/login")}
                      className={`shadow-2xl hover:shadow-xl rounded-3xl px-12 py-3 font-black text-lg transition-all duration-300 hover:scale-110 bg-white/90 hover:bg-white/100 text-gray-900 backdrop-blur-xl border border-gray-200/50 hover:border-gray-300/70`}
                    >
                      Get Started
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Dark Mode Toggle */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-2xl shadow-xl backdrop-blur-xl border transition-all duration-300 cursor-pointer hover:shadow-2xl ${
                isDark 
                  ? 'bg-slate-700/70 border-slate-500/50 hover:bg-slate-600/90' 
                  : 'bg-white/90 border-gray-200/50 hover:bg-white/100'
              }`}
              onClick={toggleDarkMode}
            >
              {isDark ? (
                <Sun size={22} className="text-yellow-400 drop-shadow-lg" />
              ) : (
                <Moon size={22} className="text-gray-800 drop-shadow-lg" />
              )}
            </motion.div>
          </div>
        </div>

        {/* Mobile Navbar */}
        <div className="flex md:hidden items-center justify-between px-6 h-full">
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-xl border-2 border-white/40 drop-shadow-lg w-12 h-12 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white drop-shadow-md">
                <path d="M3 21V9c0-1.1.9-2 2-2h3v8h8V7h3c1.1 0 2 .9 2 2v12m-12 0v-4h10v4m-10 0h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5 7V4c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v3m10 0V4c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v3m-12 0h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="7" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                <circle cx="15" cy="7" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <Link to="/" className={`font-black text-lg tracking-tight drop-shadow-md ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              TRADING WITH ROHIT
            </Link>
          </motion.div>
          <MobileNavbar 
            user={user} 
            logoutHandler={logoutHandler}
            navigate={navigate}
            isOpen={isMobileOpen}
            setIsOpen={setIsMobileOpen}
            isDark={isDark}
            toggleDarkMode={toggleDarkMode}
          />
        </div>
      </div>

      {/* Mobile Menu Spacer */}
      <div className="h-16 md:hidden" />
    </>
  );
};

const MobileNavbar = ({ user, logoutHandler, navigate, isOpen, setIsOpen, isDark, toggleDarkMode }) => {
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <motion.div
          whileTap={{ scale: 0.95, rotate: 180 }}
          className={`p-4 rounded-3xl shadow-2xl backdrop-blur-xl border hover:shadow-2xl transition-all duration-300 ${
            isDark 
              ? 'bg-slate-800/80 border-slate-600/50 hover:bg-slate-700/90' 
              : 'bg-white/95 border-white/50 hover:bg-white/100'
          }`}
        >
          <Menu size={26} className={`${isDark ? 'text-white' : 'text-gray-900'}`} />
        </motion.div>
      </SheetTrigger>
      
      <SheetContent className={`backdrop-blur-3xl p-0 shadow-2xl w-[380px] max-w-[95vw] rounded-3xl overflow-hidden border-2 ${
        isDark 
          ? 'bg-slate-900/98 border-slate-600/60 shadow-slate-500/40' 
          : 'bg-white/98 border-white/70 shadow-lg'
      }`}>
        <div className="flex flex-col h-full max-h-screen">
          <SheetHeader className={`p-8 border-b-2 backdrop-blur-xl shadow-xl ${
            isDark 
              ? 'border-slate-600/60 bg-slate-900/90' 
              : 'border-white/60 bg-white/98'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-blue-600 rounded-3xl shadow-2xl border-4 border-white/40 drop-shadow-2xl w-16 h-16 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white drop-shadow-2xl">
                    <path d="M3 21V9c0-1.1.9-2 2-2h3v8h8V7h3c1.1 0 2 .9 2 2v12m-12 0v-4h10v4m-10 0h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M5 7V4c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v3m10 0V4c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v3m-12 0h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="9" cy="7" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="15" cy="7" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div>
                  <SheetTitle className={`font-black text-3xl drop-shadow-2xl mb-2 tracking-tight ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    TRADING WITH ROHIT
                  </SheetTitle>
                  {user && (
                    <p className={`text-lg font-bold px-6 py-2 rounded-2xl shadow-lg backdrop-blur-xl ${
                      isDark 
                        ? 'text-slate-300 bg-slate-700/70 border border-slate-500/50' 
                        : 'text-gray-900 bg-white/95 border border-white/60'
                    }`}>
                      Welcome, {user.name || 'User'}
                    </p>
                  )}
                </div>
              </div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-3xl shadow-xl backdrop-blur-xl border hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                  isDark 
                    ? 'bg-slate-700/70 border-slate-500/50 hover:bg-slate-600/90' 
                    : 'bg-white/90 border-gray-200/50 hover:bg-white/100'
                }`}
                onClick={toggleDarkMode}
              >
                {isDark ? (
                  <Sun size={26} className="text-yellow-400 drop-shadow-lg" />
                ) : (
                  <Moon size={26} className="text-gray-900 drop-shadow-lg" />
                )}
              </motion.div>
            </div>
          </SheetHeader>

          {/* Mobile Navigation */}
          <div className="flex-1 p-10 space-y-3 overflow-y-auto">
            <nav className="space-y-3">
              <SheetClose asChild>
                <motion.div
                  whileHover={{ scale: 1.03, x: 6 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group flex items-center gap-5 p-6 rounded-3xl shadow-2xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:shadow-xl border-2 ${
                    isDark 
                      ? 'bg-slate-800/80 border-slate-600/50 hover:bg-slate-700/95' 
                      : 'bg-white/98 border-white/60 hover:bg-gray-50/95 hover:border-gray-300/80'
                  }`}
                >
                  <div className={`p-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 group-hover:scale-110 shrink-0 ${
                    isDark 
                      ? 'bg-slate-600/40 border-slate-500/40 hover:bg-slate-500/60' 
                      : 'bg-blue-400/40 border-blue-300/50 hover:bg-blue-500/60'
                  }`}>
                    <Home size={26} className={`drop-shadow-lg ${isDark ? 'text-white' : 'text-blue-600'}`} />
                  </div>
                  <Link to="/" className={`font-black text-xl flex-1 drop-shadow-lg ${
                    isDark 
                      ? 'text-white group-hover:text-slate-300' 
                      : 'text-gray-900 group-hover:text-gray-700'
                  }`}>
                    Home
                  </Link>
                </motion.div>
              </SheetClose>

              <SheetClose asChild>
                <motion.div
                  whileHover={{ scale: 1.03, x: 6 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group flex items-center gap-5 p-6 rounded-3xl shadow-2xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:shadow-xl border-2 ${
                    isDark 
                      ? 'bg-slate-800/80 border-slate-600/50 hover:bg-slate-700/95' 
                      : 'bg-white/98 border-white/60 hover:bg-emerald-50/95 hover:border-emerald-300/80'
                  }`}
                >
                  <div className={`p-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 group-hover:scale-110 shrink-0 ${
                    isDark 
                      ? 'bg-emerald-600/40 border-emerald-500/40 hover:bg-emerald-500/60' 
                      : 'bg-emerald-400/40 border-emerald-300/50 hover:bg-emerald-500/60'
                  }`}>
                    <BookOpen size={26} className={`drop-shadow-lg ${isDark ? 'text-white' : 'text-emerald-600'}`} />
                  </div>
                  <Link to="/my-learning" className={`font-black text-xl flex-1 drop-shadow-lg ${
                    isDark 
                      ? 'text-white group-hover:text-emerald-300' 
                      : 'text-gray-900 group-hover:text-emerald-700'
                  }`}>
                    My Learning
                  </Link>
                </motion.div>
              </SheetClose>

              <SheetClose asChild>
                <motion.div
                  whileHover={{ scale: 1.03, x: 6 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group flex items-center gap-5 p-6 rounded-3xl shadow-2xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:shadow-xl border-2 ${
                    isDark 
                      ? 'bg-slate-800/80 border-slate-600/50 hover:bg-slate-700/95' 
                      : 'bg-white/98 border-white/60 hover:bg-purple-50/95 hover:border-purple-300/80'
                  }`}
                >
                  <div className={`p-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 group-hover:scale-110 shrink-0 ${
                    isDark 
                      ? 'bg-purple-600/40 border-purple-500/40 hover:bg-purple-500/60' 
                      : 'bg-purple-400/40 border-purple-300/50 hover:bg-purple-500/60'
                  }`}>
                    <User size={26} className={`drop-shadow-lg ${isDark ? 'text-white' : 'text-purple-600'}`} />
                  </div>
                  <Link to="/profile" className={`font-black text-xl flex-1 drop-shadow-lg ${
                    isDark 
                      ? 'text-white group-hover:text-purple-300' 
                      : 'text-gray-900 group-hover:text-purple-700'
                  }`}>
                    Profile
                  </Link>
                </motion.div>
              </SheetClose>

              {user && (
                <motion.div
                  whileHover={{ scale: 1.03, x: 6 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={logoutHandler}
                  className={`group flex items-center gap-5 p-6 rounded-3xl shadow-2xl backdrop-blur-xl cursor-pointer transition-all duration-300 hover:shadow-2xl border-2 ${
                    isDark 
                      ? 'bg-slate-800/80 border-slate-600/50 hover:bg-red-900/80 hover:border-red-600/50' 
                      : 'bg-white/98 border-white/60 hover:bg-red-50/95 hover:border-red-300/80'
                  }`}
                >
                  <div className={`p-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 group-hover:scale-110 shrink-0 ${
                    isDark 
                      ? 'bg-red-600/40 border-red-500/40 hover:bg-red-500/60' 
                      : 'bg-red-400/40 border-red-300/50 hover:bg-red-500/60'
                  }`}>
                    <LogOut size={26} className={`drop-shadow-lg ${isDark ? 'text-white' : 'text-red-600'}`} />
                  </div>
                  <span className={`font-black text-xl flex-1 drop-shadow-lg ${
                    isDark 
                      ? 'text-red-300 group-hover:text-red-200' 
                      : 'text-red-800 group-hover:text-red-900'
                  }`}>
                    Log Out
                  </span>
                </motion.div>
              )}
            </nav>
          </div>

          {/* Instructor Dashboard */}
          {user?.role === "instructor" && (
            <div className={`p-10 pt-0 border-t-2 backdrop-blur-xl shadow-2xl ${
              isDark 
                ? 'border-slate-600/60 bg-slate-800/80' 
                : 'border-white/60 bg-gray-50/95'
            }`}>
              <SheetClose asChild>
                <motion.div
                  whileHover={{ scale: 1.08, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate("/admin/dashboard")}
                  className={`w-full font-black py-7 px-12 rounded-3xl shadow-3xl hover:shadow-emerald-500/50 transition-all duration-500 text-2xl flex items-center justify-center gap-6 backdrop-blur-2xl border-4 ${
                    isDark 
                      ? 'bg-gradient-to-r from-emerald-600 via-slate-600 to-emerald-700 hover:from-emerald-700 hover:via-slate-700 hover:to-emerald-800 border-emerald-400/70 text-white shadow-emerald-400/40' 
                      : 'bg-gradient-to-r from-emerald-500 via-gray-100 to-emerald-600 hover:from-emerald-600 hover:via-gray-200 hover:to-emerald-700 border-emerald-400/70 text-gray-900 shadow-emerald-400/40'
                  }`}
                >
                  <div className="p-4 bg-white/40 rounded-2xl shadow-2xl border border-white/60 backdrop-blur-sm">
                    <GraduationCap size={32} className={`drop-shadow-2xl ${isDark ? 'text-white' : 'text-gray-900'}`} />
                  </div>
                  <span>Instructor Dashboard</span>
                  <div className="w-4 h-4 bg-white/80 rounded-full animate-ping drop-shadow-lg" />
                </motion.div>
              </SheetClose>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Navbar;
