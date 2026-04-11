import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Shop } from "../types";
import { CATEGORY_COLORS } from "../types";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function createShopIcon(shop: Shop, isSelected: boolean) {
  const color = CATEGORY_COLORS[shop.category] || "#2563EB";
  const size = isSelected ? 48 : 36;
  const pulse = isSelected ? `
    <div style="
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: ${size + 20}px;
      height: ${size + 20}px;
      border-radius: 50%;
      background: ${color}33;
      animation: pulse 1.5s ease-out infinite;
    "></div>
  ` : "";

  const html = `
    <div style="position: relative; width: ${size}px; height: ${size + 10}px; display: flex; flex-direction: column; align-items: center;">
      ${pulse}
      <div style="
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        border: 3px solid white;
        box-shadow: 0 4px 20px ${color}66, 0 2px 8px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        position: relative;
        z-index: 1;
      ">
        <div style="font-size: ${isSelected ? 20 : 16}px; line-height: 1; user-select: none;">
          ${getCategoryEmoji(shop.category)}
        </div>
      </div>
      <div style="
        width: 6px;
        height: 6px;
        background: ${color};
        border-radius: 50%;
        margin-top: 2px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.15);
      "></div>
      <style>
        @keyframes pulse {
          0% { opacity: 0.8; transform: translate(-50%, -50%) scale(0.8); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.5); }
        }
      </style>
    </div>
  `;

  return L.divIcon({
    html,
    className: "",
    iconSize: [size, size + 10],
    iconAnchor: [size / 2, size + 10],
    popupAnchor: [0, -size - 10],
  });
}

function getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    "Food & Drinks": "🍽",
    "Grocery": "🛒",
    "Medical": "💊",
    "Electronics": "📱",
    "Clothing": "👗",
    "Services": "🔧",
    "Salon": "✂️",
    "Hardware": "🔨",
    "Education": "📚",
    "Other": "📦",
  };
  return map[category] || "📍";
}

function LocationTracker({
  onLocation,
  locateTrigger,
}: {
  onLocation: (lat: number, lng: number) => void;
  locateTrigger: number;
}) {
  const map = useMap();

  useEffect(() => {
    const onFound = (e: L.LocationEvent) => {
      onLocation(e.latlng.lat, e.latlng.lng);
      map.flyTo(e.latlng, 15, { animate: true, duration: 1.5 });
    };
    const onError = () => {
      map.setView([28.6139, 77.209], 14);
    };
    map.on("locationfound", onFound);
    map.on("locationerror", onError);
    map.locate({ watch: false, enableHighAccuracy: true });
    return () => {
      map.off("locationfound", onFound);
      map.off("locationerror", onError);
    };
  }, [locateTrigger]);

  return null;
}

function FlyToShop({ shop }: { shop: Shop | null }) {
  const map = useMap();

  useEffect(() => {
    if (shop) {
      map.flyTo([shop.lat, shop.lng], 17, {
        animate: true,
        duration: 1.2,
        easeLinearity: 0.25,
      });
    }
  }, [shop]);

  return null;
}

function MapClickHandler({
  isAdmin,
  onLongPress,
}: {
  isAdmin: boolean;
  onLongPress: (lat: number, lng: number) => void;
}) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMapEvents({
    mousedown(e) {
      if (!isAdmin) return;
      timerRef.current = setTimeout(() => {
        onLongPress(e.latlng.lat, e.latlng.lng);
      }, 600);
    },
    mouseup() {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    mousemove() {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    contextmenu(e) {
      if (!isAdmin) return;
      e.originalEvent.preventDefault();
      onLongPress(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}

interface MapViewProps {
  shops: Shop[];
  selectedShop: Shop | null;
  isAdmin: boolean;
  onSelectShop: (shop: Shop) => void;
  onLongPress: (lat: number, lng: number) => void;
  onLocate: () => void;
  userLocation: { lat: number; lng: number } | null;
  setUserLocation: (loc: { lat: number; lng: number }) => void;
  locateTrigger?: number;
}

export function MapView({
  shops,
  selectedShop,
  isAdmin,
  onSelectShop,
  onLongPress,
  userLocation,
  setUserLocation,
  locateTrigger = 0,
}: MapViewProps) {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={[28.6139, 77.209]}
        zoom={14}
        className="w-full h-full"
        zoomControl={false}
        whenReady={() => setMapReady(true)}
        style={{ background: "#f0f4f8" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        <LocationTracker
          onLocation={(lat, lng) => setUserLocation({ lat, lng })}
          locateTrigger={locateTrigger}
        />
        <FlyToShop shop={selectedShop} />
        <MapClickHandler isAdmin={isAdmin} onLongPress={onLongPress} />

        {userLocation && (
          <Marker
            position={[userLocation.lat, userLocation.lng]}
            icon={L.divIcon({
              html: `
                <div style="position:relative; width:20px; height:20px;">
                  <div style="
                    position:absolute; inset:0;
                    border-radius:50%;
                    background:#2563EB22;
                    animation: userPulse 2s ease-out infinite;
                  "></div>
                  <div style="
                    position:absolute;
                    top:50%;left:50%;
                    transform:translate(-50%,-50%);
                    width:14px;height:14px;
                    border-radius:50%;
                    background:#2563EB;
                    border:2.5px solid white;
                    box-shadow:0 2px 8px #2563EB66;
                  "></div>
                  <style>
                    @keyframes userPulse {
                      0%{opacity:1;transform:scale(1);}
                      100%{opacity:0;transform:scale(2.5);}
                    }
                  </style>
                </div>
              `,
              className: "",
              iconSize: [20, 20],
              iconAnchor: [10, 10],
            })}
          />
        )}

        {shops.map((shop) => (
          <Marker
            key={shop.id}
            position={[shop.lat, shop.lng]}
            icon={createShopIcon(shop, selectedShop?.id === shop.id)}
            eventHandlers={{
              click: () => onSelectShop(shop),
            }}
          />
        ))}
      </MapContainer>

      {isAdmin && mapReady && (
        <div
          style={{
            position: "absolute",
            bottom: "140px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(37,99,235,0.92)",
            backdropFilter: "blur(12px)",
            color: "white",
            borderRadius: "24px",
            padding: "8px 20px",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.02em",
            zIndex: 900,
            pointerEvents: "none",
            boxShadow: "0 4px 20px rgba(37,99,235,0.4)",
          }}
        >
          Long press or right-click to add shop
        </div>
      )}
    </div>
  );
}
