import { createContext, useContext, useState } from "react";
import carsData from "../data/cars.json";
import { getWishlist, toggleWishlist, getCompareList, toggleCompare } from "../utils/localStorage";
import { useToast } from "./ToastContext";

const CarsContext = createContext();

export const CarsProvider = ({ children }) => {
  const [cars] = useState(carsData);
  const [wishlist, setWishlist] = useState(getWishlist());
  const [compareList, setCompareList] = useState(getCompareList());
  const { showToast } = useToast() || {};

  const handleToggleWishlist = (carId) => {
    const updated = toggleWishlist(carId);
    setWishlist(updated);
    const inList = updated.includes(carId);
    showToast?.(inList ? "Added to wishlist" : "Removed from wishlist", "info");
  };

  const handleToggleCompare = (carId) => {
    const { list, limitReached } = toggleCompare(carId);
    if (limitReached) {
      showToast?.("You can compare up to 3 cars only", "error");
      return;
    }
    setCompareList(list);
  };

  const getCarById = (id) => cars.find((c) => String(c.id) === String(id));

  return (
    <CarsContext.Provider
      value={{ cars, wishlist, compareList, handleToggleWishlist, handleToggleCompare, getCarById }}
    >
      {children}
    </CarsContext.Provider>
  );
};

export const useCars = () => useContext(CarsContext);
