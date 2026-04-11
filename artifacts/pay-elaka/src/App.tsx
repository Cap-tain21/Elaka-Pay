import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapView } from "./components/MapView";
import { SearchBar } from "./components/SearchBar";
import { BottomSheet } from "./components/BottomSheet";
import { ShopCard } from "./components/ShopCard";
import { ShopForm } from "./components/ShopForm";
import { AdminPinModal } from "./components/AdminPinModal";
import { ShopListSheet } from "./components/ShopListSheet";
import { useShops } from "./hooks/useShops";
import { Shop, Category } from "./types";
import { Locate, List, X, ChevronLeft } from "lucide-react";

type SheetMode = "list" | "detail";

export default function App() {
  const { shops, createShop, editShop, removeShop, visit } = useShops();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetMode, setSheetMode] = useState<SheetMode>("list");
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingShop, setEditingShop] = useState<Shop | null>(null);
  const [pendingLocation, setPendingLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [mapLocateTrigger, setMapLocateTrigger] = useState(0);

  const filteredShops = useMemo(() => {
    return shops.filter((shop) => {
      const matchesCategory =
        selectedCategory === "All" || shop.category === selectedCategory;
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        shop.name.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.upiId.toLowerCase().includes(q) ||
        shop.note.toLowerCase().includes(q) ||
        shop.phone.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [shops, query, selectedCategory]);

  const handleSelectShop = useCallback(
    (shop: Shop) => {
      setSelectedShop(shop);
      setSheetMode("detail");
      setSheetOpen(true);
      visit(shop.id);
    },
    [visit]
  );

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setShowPinModal(true);
    }
  };

  const handleLongPress = (lat: number, lng: number) => {
    if (!isAdmin) return;
    setPendingLocation({ lat, lng });
    setEditingShop(null);
    setShowForm(true);
  };

  const handleEdit = (shop: Shop) => {
    setEditingShop(shop);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    removeShop(id);
    setSheetOpen(false);
    setSelectedShop(null);
  };

  const handleFormSubmit = (data: Omit<Shop, "id" | "visitCount" | "createdAt">) => {
    if (editingShop) {
      editShop({ ...editingShop, ...data });
      if (selectedShop?.id === editingShop.id) {
        setSelectedShop({ ...editingShop, ...data });
      }
    } else {
      const newShop = createShop(data);
      handleSelectShop(newShop);
    }
    setEditingShop(null);
    setPendingLocation(null);
  };

  const handleLocate = () => {
    setMapLocateTrigger((t) => t + 1);
  };

  const handleShowList = () => {
    setSelectedShop(null);
    setSheetMode("list");
    setSheetOpen(true);
  };

  const handleSheetClose = () => {
    setSheetOpen(false);
    if (sheetMode === "detail") {
      setTimeout(() => {
        setSelectedShop(null);
      }, 400);
    }
  };

  const handleBackToList = () => {
    setSheetMode("list");
    setSelectedShop(null);
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
        position: "relative",
        background: "#F0F4F8",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <MapView
          shops={filteredShops}
          selectedShop={selectedShop}
          isAdmin={isAdmin}
          onSelectShop={handleSelectShop}
          onLongPress={handleLongPress}
          onLocate={handleLocate}
          userLocation={userLocation}
          setUserLocation={setUserLocation}
          locateTrigger={mapLocateTrigger}
        />
      </div>

      <SearchBar
        query={query}
        setQuery={setQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isAdmin={isAdmin}
        onAdminToggle={handleAdminToggle}
        shopCount={filteredShops.length}
      />

      <div
        style={{
          position: "absolute",
          right: "16px",
          bottom: "140px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          zIndex: 900,
        }}
      >
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={handleLocate}
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            border: "none",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.08)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          title="Locate me"
        >
          <Locate size={22} color="#2563EB" strokeWidth={2.5} />
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={handleShowList}
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            border: "none",
            background: sheetOpen && sheetMode === "list"
              ? "#2563EB"
              : "rgba(255,255,255,0.95)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.08)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s ease",
          }}
          title="Shop list"
        >
          <List
            size={22}
            color={sheetOpen && sheetMode === "list" ? "white" : "#111111"}
            strokeWidth={2.5}
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "rgba(37,99,235,0.95)",
              backdropFilter: "blur(12px)",
              color: "white",
              borderRadius: "16px",
              padding: "10px 20px",
              fontSize: "13px",
              fontWeight: 700,
              zIndex: 800,
              pointerEvents: "none",
              boxShadow: "0 4px 20px rgba(37,99,235,0.5)",
              letterSpacing: "0.02em",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: sheetOpen ? 0 : 1,
            }}
          >
            🛡 Admin Mode — Long press map to add shop
          </motion.div>
        )}
      </AnimatePresence>

      <BottomSheet
        isOpen={sheetOpen}
        onClose={handleSheetClose}
        snapPoints={sheetMode === "detail" ? [0.42, 0.82] : [0.38, 0.75]}
      >
        <AnimatePresence mode="wait">
          {sheetMode === "list" ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
            >
              <ShopListSheet
                shops={filteredShops}
                onSelectShop={handleSelectShop}
                selectedShop={selectedShop}
              />
            </motion.div>
          ) : selectedShop ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
            >
              <div style={{ display: "flex", alignItems: "center", padding: "0 16px 12px" }}>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleBackToList}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#2563EB",
                    fontSize: "14px",
                    fontWeight: 600,
                    fontFamily: "inherit",
                    padding: "4px 0",
                  }}
                >
                  <ChevronLeft size={18} strokeWidth={2.5} />
                  All shops
                </motion.button>
              </div>
              <ShopCard
                shop={selectedShop}
                isAdmin={isAdmin}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onVisit={visit}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </BottomSheet>

      <AdminPinModal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        onSuccess={() => setIsAdmin(true)}
      />

      <ShopForm
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingShop(null);
          setPendingLocation(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingShop}
        defaultLat={pendingLocation?.lat ?? userLocation?.lat ?? 28.6139}
        defaultLng={pendingLocation?.lng ?? userLocation?.lng ?? 77.209}
      />
    </div>
  );
}
