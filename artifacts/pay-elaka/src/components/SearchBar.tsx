import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Shield, ShieldOff } from "lucide-react";
import { Category, CATEGORIES, CATEGORY_ICONS } from "../types";

interface SearchBarProps {
  query: string;
  setQuery: (q: string) => void;
  selectedCategory: Category;
  setSelectedCategory: (c: Category) => void;
  isAdmin: boolean;
  onAdminToggle: () => void;
  shopCount: number;
}

export function SearchBar({
  query,
  setQuery,
  selectedCategory,
  setSelectedCategory,
  isAdmin,
  onAdminToggle,
  shopCount,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        padding: "env(safe-area-inset-top, 12px) 16px 0",
        paddingTop: "calc(env(safe-area-inset-top, 0px) + 12px)",
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      <div style={{ pointerEvents: "all" }}>
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          style={{
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: "20px",
            boxShadow: focused
              ? "0 8px 40px rgba(0,0,0,0.15), 0 0 0 2px rgba(37,99,235,0.3)"
              : "0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)",
            transition: "box-shadow 0.25s ease",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "14px 16px",
            }}
          >
            <Search
              size={18}
              strokeWidth={2.5}
              style={{
                color: focused ? "#2563EB" : "#6B7280",
                transition: "color 0.2s ease",
                flexShrink: 0,
              }}
            />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search shops, UPI, category..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: "16px",
                fontWeight: 500,
                color: "#111111",
                fontFamily: "inherit",
                caretColor: "#2563EB",
              }}
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  onClick={() => setQuery("")}
                  style={{
                    background: "#F3F4F6",
                    border: "none",
                    borderRadius: "50%",
                    width: "28px",
                    height: "28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  <X size={14} strokeWidth={2.5} color="#6B7280" />
                </motion.button>
              )}
            </AnimatePresence>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onAdminToggle}
              style={{
                background: isAdmin ? "rgba(37,99,235,0.1)" : "transparent",
                border: "none",
                borderRadius: "12px",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              {isAdmin ? (
                <Shield size={18} color="#2563EB" strokeWidth={2.5} />
              ) : (
                <ShieldOff size={18} color="#6B7280" strokeWidth={2} />
              )}
            </motion.button>
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              padding: "0 16px 12px",
              overflowX: "auto",
              scrollbarWidth: "none",
            }}
          >
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: selectedCategory === cat ? 700 : 500,
                  background:
                    selectedCategory === cat
                      ? "#2563EB"
                      : "rgba(0,0,0,0.05)",
                  color: selectedCategory === cat ? "white" : "#374151",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: "12px" }}>{CATEGORY_ICONS[cat]}</span>
                <span>{cat}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            textAlign: "center",
            marginTop: "8px",
            fontSize: "12px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 1px 4px rgba(0,0,0,0.4)",
            letterSpacing: "0.03em",
          }}
        >
          {shopCount} {shopCount === 1 ? "shop" : "shops"} nearby
        </motion.div>
      </div>
    </div>
  );
}
