import { useState, useCallback, useEffect } from "react";
import { Shop } from "../types";
import {
  getShops,
  addShop,
  updateShop,
  deleteShop,
  incrementVisit,
  generateId,
} from "../store";

export function useShops() {
  const [shops, setShops] = useState<Shop[]>([]);

  useEffect(() => {
    setShops(getShops());
  }, []);

  const refresh = useCallback(() => {
    setShops(getShops());
  }, []);

  const createShop = useCallback(
    (data: Omit<Shop, "id" | "visitCount" | "createdAt">) => {
      const shop: Shop = {
        ...data,
        id: generateId(),
        visitCount: 0,
        createdAt: Date.now(),
      };
      addShop(shop);
      setShops(getShops());
      return shop;
    },
    []
  );

  const editShop = useCallback((shop: Shop) => {
    updateShop(shop);
    setShops(getShops());
  }, []);

  const removeShop = useCallback((id: string) => {
    deleteShop(id);
    setShops(getShops());
  }, []);

  const visit = useCallback((id: string) => {
    incrementVisit(id);
    setShops(getShops());
  }, []);

  return { shops, refresh, createShop, editShop, removeShop, visit };
}
