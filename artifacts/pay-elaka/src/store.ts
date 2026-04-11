import { Shop } from "./types";

const STORAGE_KEY = "payelaka_shops";
const ADMIN_PIN = "1234";

const DEMO_SHOPS: Shop[] = [
  {
    id: "demo_1",
    name: "Raju Chai Corner",
    category: "Food & Drinks",
    phone: "+91 98765 43210",
    upiId: "rajuchai@upi",
    note: "Best cutting chai in town. Opens at 6 AM.",
    lat: 28.6139,
    lng: 77.209,
    visitCount: 142,
    createdAt: Date.now() - 86400000 * 30,
  },
  {
    id: "demo_2",
    name: "Sharma Medical Store",
    category: "Medical",
    phone: "+91 99887 65432",
    upiId: "sharmamedical@upi",
    note: "24x7 open. All medicines available.",
    lat: 28.6149,
    lng: 77.2105,
    visitCount: 89,
    createdAt: Date.now() - 86400000 * 15,
  },
  {
    id: "demo_3",
    name: "Priya Grocery",
    category: "Grocery",
    phone: "+91 98123 45678",
    upiId: "priyagrocery@upi",
    note: "Fresh vegetables daily. Home delivery available.",
    lat: 28.6128,
    lng: 77.2075,
    visitCount: 56,
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: "demo_4",
    name: "TechZone Electronics",
    category: "Electronics",
    phone: "+91 90000 11111",
    upiId: "techzone@upi",
    note: "Phones, accessories, and repair services.",
    lat: 28.6158,
    lng: 77.208,
    visitCount: 33,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: "demo_5",
    name: "Style Studio Salon",
    category: "Salon",
    phone: "+91 91234 56789",
    upiId: "stylestudio@upi",
    note: "Unisex salon. Appointment preferred.",
    lat: 28.6135,
    lng: 77.2112,
    visitCount: 78,
    createdAt: Date.now() - 86400000 * 20,
  },
];

export function getShops(): Shop[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_SHOPS));
      return DEMO_SHOPS;
    }
    return JSON.parse(raw);
  } catch {
    return DEMO_SHOPS;
  }
}

export function saveShops(shops: Shop[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(shops));
}

export function addShop(shop: Shop): void {
  const shops = getShops();
  shops.push(shop);
  saveShops(shops);
}

export function updateShop(shop: Shop): void {
  const shops = getShops();
  const idx = shops.findIndex((s) => s.id === shop.id);
  if (idx !== -1) {
    shops[idx] = shop;
    saveShops(shops);
  }
}

export function deleteShop(id: string): void {
  const shops = getShops();
  saveShops(shops.filter((s) => s.id !== id));
}

export function incrementVisit(id: string): void {
  const shops = getShops();
  const idx = shops.findIndex((s) => s.id === id);
  if (idx !== -1) {
    shops[idx].visitCount++;
    saveShops(shops);
  }
}

export function checkPin(pin: string): boolean {
  return pin === ADMIN_PIN;
}

export function generateId(): string {
  return `shop_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
