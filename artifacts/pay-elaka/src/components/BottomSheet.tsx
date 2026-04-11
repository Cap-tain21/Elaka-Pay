import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useAnimation, PanInfo } from "framer-motion";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  snapPoints?: number[];
}

export function BottomSheet({
  isOpen,
  onClose,
  children,
  snapPoints = [0.35, 0.7],
}: BottomSheetProps) {
  const [currentSnap, setCurrentSnap] = useState(0);
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  const getWindowHeight = () => window.innerHeight;
  const snapHeights = snapPoints.map((s) => s * getWindowHeight());

  useEffect(() => {
    if (isOpen) {
      setCurrentSnap(0);
      controls.start({
        y: getWindowHeight() - snapHeights[0],
        transition: { type: "spring", stiffness: 350, damping: 35 },
      });
    } else {
      controls.start({
        y: getWindowHeight(),
        transition: { type: "spring", stiffness: 350, damping: 35 },
      });
    }
  }, [isOpen]);

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const windowH = getWindowHeight();
      const velocity = info.velocity.y;
      const currentY = windowH - snapHeights[currentSnap];

      if (velocity > 600) {
        if (currentSnap === 0) {
          onClose();
          controls.start({
            y: windowH,
            transition: { type: "spring", stiffness: 350, damping: 35 },
          });
        } else {
          const nextSnap = currentSnap - 1;
          setCurrentSnap(nextSnap);
          controls.start({
            y: windowH - snapHeights[nextSnap],
            transition: { type: "spring", stiffness: 350, damping: 35 },
          });
        }
        return;
      }

      if (velocity < -600) {
        const nextSnap = Math.min(currentSnap + 1, snapHeights.length - 1);
        setCurrentSnap(nextSnap);
        controls.start({
          y: windowH - snapHeights[nextSnap],
          transition: { type: "spring", stiffness: 350, damping: 35 },
        });
        return;
      }

      const finalY = currentY + info.offset.y;
      let closestSnap = 0;
      let closestDist = Infinity;

      snapHeights.forEach((sh, i) => {
        const dist = Math.abs(windowH - sh - finalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestSnap = i;
        }
      });

      if (finalY > windowH - snapHeights[0] * 0.5) {
        onClose();
        controls.start({
          y: windowH,
          transition: { type: "spring", stiffness: 350, damping: 35 },
        });
        return;
      }

      setCurrentSnap(closestSnap);
      controls.start({
        y: windowH - snapHeights[closestSnap],
        transition: { type: "spring", stiffness: 350, damping: 35 },
      });
    },
    [currentSnap, snapHeights, onClose, controls]
  );

  if (!isOpen && !controls) return null;

  return (
    <>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1100,
            background: "transparent",
            pointerEvents: "none",
          }}
        />
      )}

      <motion.div
        ref={containerRef}
        animate={controls}
        initial={{ y: window.innerHeight }}
        drag="y"
        dragConstraints={{ top: window.innerHeight - snapHeights[snapHeights.length - 1] - 20, bottom: window.innerHeight }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1200,
          height: `${snapHeights[snapHeights.length - 1] + 40}px`,
          display: "flex",
          flexDirection: "column",
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(30px)",
          WebkitBackdropFilter: "blur(30px)",
          borderRadius: "28px 28px 0 0",
          boxShadow: "0 -4px 40px rgba(0,0,0,0.12), 0 -1px 8px rgba(0,0,0,0.06)",
          touchAction: "pan-y",
          cursor: "grab",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "12px 0 8px",
            flexShrink: 0,
            cursor: "grab",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "4px",
              borderRadius: "4px",
              background: "rgba(0,0,0,0.15)",
            }}
          />
        </div>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            paddingBottom: "env(safe-area-inset-bottom, 20px)",
          }}
          onTouchStart={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </motion.div>
    </>
  );
}
