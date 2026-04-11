import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Shop, CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS, Category } from "../types";

interface ShopFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Shop, "id" | "visitCount" | "createdAt">) => void;
  initialData?: Shop | null;
  defaultLat?: number;
  defaultLng?: number;
}

export function ShopForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  defaultLat = 28.6139,
  defaultLng = 77.209,
}: ShopFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("Other");
  const [phone, setPhone] = useState("");
  const [upiId, setUpiId] = useState("");
  const [note, setNote] = useState("");
  const [lat, setLat] = useState(defaultLat);
  const [lng, setLng] = useState(defaultLng);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setCategory(initialData.category as Category);
      setPhone(initialData.phone);
      setUpiId(initialData.upiId);
      setNote(initialData.note);
      setLat(initialData.lat);
      setLng(initialData.lng);
    } else {
      setName("");
      setCategory("Other");
      setPhone("");
      setUpiId("");
      setNote("");
      setLat(defaultLat);
      setLng(defaultLng);
    }
  }, [initialData, defaultLat, defaultLng, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !upiId.trim()) return;
    onSubmit({ name, category, phone, upiId, note, lat, lng });
    onClose();
  };

  const categories = CATEGORIES.filter((c) => c !== "All");

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              zIndex: 2000,
              backdropFilter: "blur(4px)",
            }}
          />
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              background: "white",
              borderRadius: "28px 28px 0 0",
              padding: "0 0 env(safe-area-inset-bottom, 20px)",
              zIndex: 2100,
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 -4px 40px rgba(0,0,0,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 20px 16px",
                position: "sticky",
                top: 0,
                background: "white",
                zIndex: 1,
                borderBottom: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111111",
                  margin: 0,
                  letterSpacing: "-0.02em",
                }}
              >
                {initialData ? "Edit Shop" : "Add New Shop"}
              </h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#F3F4F6",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} color="#6B7280" strokeWidth={2.5} />
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
              <FormField label="Shop Name *">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Raju Chai Corner"
                  required
                  style={inputStyle}
                />
              </FormField>

              <FormField label="Category">
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "8px",
                  }}
                >
                  {categories.map((cat) => {
                    const color = CATEGORY_COLORS[cat];
                    const isSelected = category === cat;
                    return (
                      <motion.button
                        key={cat}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setCategory(cat)}
                        style={{
                          padding: "10px 8px",
                          borderRadius: "14px",
                          border: `2px solid ${isSelected ? color : "transparent"}`,
                          background: isSelected ? color + "18" : "#F9FAFB",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: 600,
                          color: isSelected ? color : "#6B7280",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "4px",
                          fontFamily: "inherit",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <span style={{ fontSize: "18px" }}>{CATEGORY_ICONS[cat]}</span>
                        <span style={{ fontSize: "11px", lineHeight: 1.2, textAlign: "center" }}>{cat}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </FormField>

              <FormField label="UPI ID *">
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. shopname@upi"
                  required
                  style={{ ...inputStyle, fontFamily: "monospace" }}
                />
              </FormField>

              <FormField label="Phone Number">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  style={inputStyle}
                />
              </FormField>

              <FormField label="Note / Description">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Any helpful info about this shop..."
                  rows={3}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    lineHeight: 1.5,
                  }}
                />
              </FormField>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <FormField label="Latitude">
                  <input
                    type="number"
                    value={lat}
                    onChange={(e) => setLat(parseFloat(e.target.value))}
                    step="0.0001"
                    style={inputStyle}
                  />
                </FormField>
                <FormField label="Longitude">
                  <input
                    type="number"
                    value={lng}
                    onChange={(e) => setLng(parseFloat(e.target.value))}
                    step="0.0001"
                    style={inputStyle}
                  />
                </FormField>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                style={{
                  width: "100%",
                  padding: "16px",
                  borderRadius: "18px",
                  border: "none",
                  background: "linear-gradient(135deg, #2563EB, #1d4ed8)",
                  color: "white",
                  fontSize: "16px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  letterSpacing: "0.02em",
                  boxShadow: "0 4px 20px rgba(37,99,235,0.4)",
                  marginTop: "8px",
                }}
              >
                {initialData ? "Save Changes" : "Add Shop"}
              </motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  borderRadius: "14px",
  border: "2px solid rgba(0,0,0,0.08)",
  background: "#F9FAFB",
  fontSize: "15px",
  fontWeight: 500,
  color: "#111111",
  outline: "none",
  fontFamily: "inherit",
  boxSizing: "border-box",
  transition: "border-color 0.2s ease",
};

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label
        style={{
          display: "block",
          fontSize: "12px",
          fontWeight: 700,
          color: "#6B7280",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}
