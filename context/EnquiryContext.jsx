"use client";

import { createContext, useContext, useState } from "react";

export const EnquiryContext = createContext({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

export function EnquiryProvider({ children }) {
  const [enquiry, setEnquiry] = useState({ open: false, product: "" });

  const openEnquiry = (product = "") => setEnquiry({ open: true, product });
  const closeEnquiry = () => setEnquiry((s) => ({ ...s, open: false }));

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry, enquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
}
