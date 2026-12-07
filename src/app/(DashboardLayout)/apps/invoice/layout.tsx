"use client";

import type { ReactNode } from "react";
import { InvoiceProvider } from "@/components/modules/apps/invoiceStore";

export default function InvoiceLayout({ children }: { children: ReactNode }) {
  return <InvoiceProvider>{children}</InvoiceProvider>;
}
