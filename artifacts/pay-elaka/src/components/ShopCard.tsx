import { useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Phone,
  Navigation,
  Share2,
  Copy,
  Check,
  Eye,
  Pencil,
  Trash2,
  Tag,
  ChevronRight,
} from "lucide-react";
import { Shop } from "../types";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../types";

interface ShopCardProps {
  shop: Shop;
  isAdmin: boolean;
  onEdit: (shop: Shop) => void;
  onDelete: (id: string) => void;
  onVisit: (id: string) => void;
}

export function ShopCard({ shop, isAdmin, onEdit, onDelete, onVisit }: ShopCardProps) {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const color = CATEGORY_COLORS[shop.category] || "#2563EB";

  const handleCall = () => {
    window.location.href = `tel:${shop.phone}`;
    onVisit(shop.id);
  };

  const handleNavigate = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${shop.lat},${shop.lng}`,
      "_blank"
    );
    onVisit(shop.id);
  };

  const handleShare = async () => {
    const text = `${shop.name}\nCategory: ${shop.category}\nUPI: ${shop.upiId}\nPhone: ${shop.phone}${shop.note ? `\n${shop.note}` : ""}`;
    if (navigator.share) {
      await navigator.share({ title: shop.name, text });
    } else {
      await navigator.clipboard.writeText(text);
    }
    onVisit(shop.id);
  };

  const handleCopyUpi = async () => {
    await navigator.clipboard.writeText(shop.upiId);
    setCopiedUpi(true);
    onVisit(shop.id);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${shop.name}"?`)) {
      onDelete(shop.id);
    }
  };

  const upiLink = `upi://pay?pa=${shop.upiId}&pn=${encodeURIComponent(shop.name)}`;

  return (
    <div style={{ padding: "0 16px 8px" }}>
      <div
        style={{
          background: "white",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 2px 20px rgba(0,0,0,0.07)",
          border: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${color}18, ${color}08)`,
            borderBottom: `1px solid ${color}20`,
            padding: "20px 20px 16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "12px",
                    background: color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    flexShrink: 0,
                    boxShadow: `0 4px 12px ${color}44`,
                  }}
                >
                  {CATEGORY_ICONS[shop.category] || "📦"}
                </div>
                <div>
                  <h2
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#111111",
                      margin: 0,
                      lineHeight: 1.2,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {shop.name}
                  </h2>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      marginTop: "3px",
                    }}
                  >
                    <Tag size={11} color={color} strokeWidth={2.5} />
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        color: color,
                        letterSpacing: "0.02em",
                      }}
                    >
                      {shop.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                background: "rgba(0,0,0,0.05)",
                borderRadius: "12px",
                padding: "6px 10px",
                flexShrink: 0,
              }}
            >
              <Eye size={13} color="#6B7280" strokeWidth={2.5} />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#374151" }}>
                {shop.visitCount}
              </span>
            </div>
          </div>

          {shop.note && (
            <p
              style={{
                fontSize: "13px",
                color: "#6B7280",
                margin: "12px 0 0",
                lineHeight: 1.5,
                fontStyle: "italic",
              }}
            >
              "{shop.note}"
            </p>
          )}
        </div>

        <div style={{ padding: "16px 20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#F9FAFB",
              borderRadius: "16px",
              padding: "12px 14px",
              marginBottom: "12px",
            }}
          >
            <div>
              <div style={{ fontSize: "11px", color: "#9CA3AF", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                UPI ID
              </div>
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#111111",
                  marginTop: "2px",
                  fontFamily: "monospace",
                }}
              >
                {shop.upiId}
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowQr(!showQr)}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "12px",
                  border: "none",
                  background: color + "18",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
                title="Show QR Code"
              >
                📷
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleCopyUpi}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "12px",
                  border: "none",
                  background: copiedUpi ? "#10B98118" : "#F3F4F6",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s ease",
                }}
                title="Copy UPI ID"
              >
                {copiedUpi ? (
                  <Check size={16} color="#10B981" strokeWidth={3} />
                ) : (
                  <Copy size={16} color="#6B7280" strokeWidth={2} />
                )}
              </motion.button>
            </div>
          </div>

          {showQr && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "16px 0",
                marginBottom: "12px",
                background: "#F9FAFB",
                borderRadius: "16px",
              }}
            >
              <div
                style={{
                  padding: "16px",
                  background: "white",
                  borderRadius: "16px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <QRCodeSVG
                  value={upiLink}
                  size={180}
                  level="M"
                  fgColor="#111111"
                  bgColor="transparent"
                />
              </div>
              <p style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "10px", textAlign: "center" }}>
                Scan to pay via UPI
              </p>
            </motion.div>
          )}

          {shop.phone && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px",
                background: "#F9FAFB",
                borderRadius: "16px",
                marginBottom: "16px",
              }}
            >
              <Phone size={14} color="#6B7280" strokeWidth={2} />
              <span style={{ fontSize: "14px", fontWeight: 600, color: "#374151" }}>
                {shop.phone}
              </span>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <ActionButton
              icon={<Phone size={16} strokeWidth={2.5} />}
              label="Call"
              color="#10B981"
              onClick={handleCall}
            />
            <ActionButton
              icon={<Navigation size={16} strokeWidth={2.5} />}
              label="Navigate"
              color="#2563EB"
              onClick={handleNavigate}
            />
            <ActionButton
              icon={<Share2 size={16} strokeWidth={2.5} />}
              label="Share"
              color="#8B5CF6"
              onClick={handleShare}
            />
            <ActionButton
              icon={copiedUpi ? <Check size={16} strokeWidth={3} /> : <Copy size={16} strokeWidth={2.5} />}
              label={copiedUpi ? "Copied!" : "Copy UPI"}
              color={copiedUpi ? "#10B981" : "#F59E0B"}
              onClick={handleCopyUpi}
            />
          </div>

          {isAdmin && (
            <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => onEdit(shop)}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "16px",
                  border: "2px solid #2563EB22",
                  background: "rgba(37,99,235,0.06)",
                  color: "#2563EB",
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  fontFamily: "inherit",
                }}
              >
                <Pencil size={15} strokeWidth={2.5} />
                Edit
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={handleDelete}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "16px",
                  border: "2px solid #EF444422",
                  background: "rgba(239,68,68,0.06)",
                  color: "#EF4444",
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  fontFamily: "inherit",
                }}
              >
                <Trash2 size={15} strokeWidth={2.5} />
                Delete
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  color,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      style={{
        padding: "12px",
        borderRadius: "16px",
        border: "none",
        background: color + "14",
        color: color,
        fontWeight: 700,
        fontSize: "14px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "7px",
        fontFamily: "inherit",
        transition: "background 0.2s ease",
      }}
    >
      {icon}
      {label}
    </motion.button>
  );
}
