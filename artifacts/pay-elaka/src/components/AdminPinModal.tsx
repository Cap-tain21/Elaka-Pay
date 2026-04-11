import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, X } from "lucide-react";

interface AdminPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AdminPinModal({ isOpen, onClose, onSuccess }: AdminPinModalProps) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const refs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if (isOpen) {
      setPin(["", "", "", ""]);
      setError(false);
      setTimeout(() => refs[0].current?.focus(), 200);
    }
  }, [isOpen]);

  const handleChange = (idx: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const ch = val.slice(-1);
    const newPin = [...pin];
    newPin[idx] = ch;
    setPin(newPin);
    setError(false);

    if (ch && idx < 3) {
      refs[idx + 1].current?.focus();
    }

    if (idx === 3 && ch) {
      const fullPin = [...newPin.slice(0, 3), ch].join("");
      if (fullPin.length === 4) {
        checkPin(fullPin, newPin);
      }
    }
  };

  const checkPin = (fullPin: string, currentPin: string[]) => {
    if (fullPin === "1234") {
      onSuccess();
      onClose();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setPin(["", "", "", ""]);
        refs[0].current?.focus();
      }, 600);
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[idx] && idx > 0) {
      refs[idx - 1].current?.focus();
    }
  };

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
              background: "rgba(0,0,0,0.6)",
              zIndex: 3000,
              backdropFilter: "blur(8px)",
            }}
          />
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "rgba(255,255,255,0.98)",
              backdropFilter: "blur(30px)",
              borderRadius: "28px",
              padding: "32px 28px",
              zIndex: 3100,
              width: "calc(100% - 48px)",
              maxWidth: "320px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
              textAlign: "center",
            }}
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                border: "none",
                background: "#F3F4F6",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={16} color="#6B7280" strokeWidth={2.5} />
            </motion.button>

            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "18px",
                background: "rgba(37,99,235,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
              }}
            >
              <Shield size={28} color="#2563EB" strokeWidth={2} />
            </div>

            <h3
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#111111",
                margin: "0 0 6px",
                letterSpacing: "-0.02em",
              }}
            >
              Admin Mode
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "#9CA3AF",
                margin: "0 0 24px",
                lineHeight: 1.5,
              }}
            >
              Enter your 4-digit PIN to access admin features
            </p>

            <motion.div
              animate={shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : {}}
              transition={{ duration: 0.5 }}
              style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "16px" }}
            >
              {pin.map((digit, idx) => (
                <input
                  key={idx}
                  ref={refs[idx]}
                  type="password"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  style={{
                    width: "56px",
                    height: "62px",
                    textAlign: "center",
                    fontSize: "24px",
                    fontWeight: 700,
                    borderRadius: "16px",
                    border: `2px solid ${error ? "#EF4444" : digit ? "#2563EB" : "rgba(0,0,0,0.1)"}`,
                    background: digit ? "rgba(37,99,235,0.06)" : "#F9FAFB",
                    outline: "none",
                    color: "#111111",
                    transition: "all 0.2s ease",
                    caretColor: "transparent",
                  }}
                />
              ))}
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    fontSize: "13px",
                    color: "#EF4444",
                    fontWeight: 600,
                    margin: "0",
                  }}
                >
                  Incorrect PIN. Try again.
                </motion.p>
              )}
            </AnimatePresence>

            <p
              style={{
                fontSize: "11px",
                color: "#D1D5DB",
                marginTop: "16px",
              }}
            >
              Hint: 1234
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
