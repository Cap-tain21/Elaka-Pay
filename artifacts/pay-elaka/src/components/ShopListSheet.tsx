import { motion } from "framer-motion";
import { Shop } from "../types";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../types";
import { Eye, ChevronRight } from "lucide-react";

interface ShopListSheetProps {
  shops: Shop[];
  onSelectShop: (shop: Shop) => void;
  selectedShop: Shop | null;
}

export function ShopListSheet({ shops, onSelectShop, selectedShop }: ShopListSheetProps) {
  if (shops.length === 0) {
    return (
      <div style={{ padding: "40px 20px", textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "12px" }}>🔍</div>
        <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#111111", margin: "0 0 6px" }}>
          No shops found
        </h3>
        <p style={{ fontSize: "13px", color: "#9CA3AF", margin: 0 }}>
          Try searching with different keywords or browse all categories.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "8px 16px 16px" }}>
      <div style={{ marginBottom: "12px" }}>
        <h3
          style={{
            fontSize: "13px",
            fontWeight: 700,
            color: "#9CA3AF",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            margin: "0 0 12px 4px",
          }}
        >
          {shops.length} Shops Nearby
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {shops.map((shop, i) => {
            const color = CATEGORY_COLORS[shop.category] || "#2563EB";
            const isSelected = selectedShop?.id === shop.id;

            return (
              <motion.div
                key={shop.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.04,
                  type: "spring",
                  stiffness: 500,
                  damping: 40,
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectShop(shop)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "14px 16px",
                  borderRadius: "20px",
                  background: isSelected ? color + "10" : "white",
                  border: `2px solid ${isSelected ? color + "40" : "rgba(0,0,0,0.05)"}`,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: isSelected
                    ? `0 4px 20px ${color}22`
                    : "0 2px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "14px",
                    background: color + "20",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    flexShrink: 0,
                  }}
                >
                  {CATEGORY_ICONS[shop.category] || "📦"}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#111111",
                      letterSpacing: "-0.01em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {shop.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "3px" }}>
                    <span
                      style={{
                        fontSize: "12px",
                        color: color,
                        fontWeight: 600,
                      }}
                    >
                      {shop.category}
                    </span>
                    <span style={{ fontSize: "11px", color: "#D1D5DB" }}>•</span>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#9CA3AF",
                        fontFamily: "monospace",
                        fontWeight: 500,
                      }}
                    >
                      {shop.upiId}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "3px",
                      background: "rgba(0,0,0,0.05)",
                      borderRadius: "8px",
                      padding: "3px 7px",
                    }}
                  >
                    <Eye size={11} color="#9CA3AF" strokeWidth={2} />
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "#6B7280" }}>
                      {shop.visitCount}
                    </span>
                  </div>
                  <ChevronRight size={16} color="#D1D5DB" strokeWidth={2} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
