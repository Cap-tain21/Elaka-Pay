export interface Shop {
  id: string;
  name: string;
  category: string;
  phone: string;
  upiId: string;
  note: string;
  lat: number;
  lng: number;
  visitCount: number;
  createdAt: number;
}

export type Category =
  | "All"
  | "Food & Drinks"
  | "Grocery"
  | "Medical"
  | "Electronics"
  | "Clothing"
  | "Services"
  | "Salon"
  | "Hardware"
  | "Education"
  | "Other";

export const CATEGORIES: Category[] = [
  "All",
  "Food & Drinks",
  "Grocery",
  "Medical",
  "Electronics",
  "Clothing",
  "Services",
  "Salon",
  "Hardware",
  "Education",
  "Other",
];

export const CATEGORY_ICONS: Record<string, string> = {
  "All": "🗂",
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

export const CATEGORY_COLORS: Record<string, string> = {
  "All": "#2563EB",
  "Food & Drinks": "#F59E0B",
  "Grocery": "#10B981",
  "Medical": "#EF4444",
  "Electronics": "#8B5CF6",
  "Clothing": "#EC4899",
  "Services": "#06B6D4",
  "Salon": "#F97316",
  "Hardware": "#6B7280",
  "Education": "#3B82F6",
  "Other": "#9CA3AF",
};
