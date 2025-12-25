import { createContext, useContext, useState } from "react";

const CouponContext = createContext<any>(null);

export const CouponProvider = ({ children }: any) => {
  const [applied, setApplied] = useState(false);

  const applyCoupon = () => setApplied(true);

  return (
    <CouponContext.Provider value={{ applied, applyCoupon }}>
      {children}
    </CouponContext.Provider>
  );
};

export const useCoupon = () => useContext(CouponContext);
