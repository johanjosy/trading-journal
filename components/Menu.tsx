"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X, User, Settings, Calendar as CalendarIcon } from "lucide-react";
import ProfilePanel from "./panels/ProfilePanel";
import AccountPanel from "./panels/AccountPanel";
import CalendarPanel from "./panels/CalendarPanel";

type Panel = "menu" | "profile" | "account" | "calendar" | null;

export default function Menu() {
  const [panel, setPanel] = useState<Panel>(null);

  useEffect(() => {
    if (panel) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [panel]);

  const menuItems = [
    { key: "profile" as const, label: "Profile", icon: User },
    { key: "account" as const, label: "Account", icon: Settings },
    { key: "calendar" as const, label: "Calendar", icon: CalendarIcon },
  ];

  return (
    <>
      <button
        onClick={() => setPanel(panel ? null : "menu")}
        className="fixed top-5 right-5 z-[60] w-10 h-10 flex items-center justify-center
                   rounded-full bg-white/80 backdrop-blur-sm hover:bg-faint/60
                   transition-colors duration-200"
        aria-label="Menu"
      >
        {panel ? (
          <X className="w-5 h-5 text-ink" />
        ) : (
          <MenuIcon className="w-5 h-5 text-ink" />
        )}
      </button>

      <AnimatePresence>
        {panel && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/5 backdrop-blur-[2px] z-[55]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPanel(null)}
            />

            {/* Panel */}
            <motion.div
              className="fixed top-0 right-0 w-full max-w-sm h-full bg-white z-[58] shadow-2xl overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="pt-20 px-6 pb-8">
                {panel === "menu" && (
                  <motion.div
                    className="space-y-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {menuItems.map((item) => (
                      <button
                        key={item.key}
                        onClick={() => setPanel(item.key)}
                        className="w-full flex items-center gap-4 px-4 py-4 rounded-xl
                                   hover:bg-surface transition-colors duration-200 text-left"
                      >
                        <item.icon className="w-5 h-5 text-muted/60" />
                        <span className="text-sm font-light text-ink">{item.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}

                {panel === "profile" && (
                  <ProfilePanel onBack={() => setPanel("menu")} />
                )}

                {panel === "account" && (
                  <AccountPanel onBack={() => setPanel("menu")} />
                )}

                {panel === "calendar" && (
                  <CalendarPanel
                    onBack={() => setPanel("menu")}
                    onClose={() => setPanel(null)}
                  />
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}