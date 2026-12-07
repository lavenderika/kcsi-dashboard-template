"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type InvoiceStatus = "Shipped" | "Delivered" | "Pending";

export type InvoiceLine = {
  id: string;
  itemName: string;
  unitPrice: number;
  units: number;
};

export type Invoice = {
  id: number;
  status: InvoiceStatus;
  orderDate: string;
  billFrom: string;
  billFromEmail: string;
  billFromAddress: string;
  billFromPhone: string;
  billTo: string;
  billToEmail: string;
  billToAddress: string;
  billToPhone: string;
  items: InvoiceLine[];
};

export type InvoiceDraft = Omit<Invoice, "id"> & { id?: number };

const STORAGE_KEY = "kcsi-invoices-v1";

function line(
  id: string,
  itemName: string,
  unitPrice: number,
  units: number
): InvoiceLine {
  return { id, itemName, unitPrice, units };
}

export const INVOICE_SEED: Invoice[] = [
  {
    id: 101,
    status: "Shipped",
    orderDate: "",
    billFrom: "PineappleInc.",
    billFromEmail: "first@xabz.com",
    billFromAddress: "Ganesh glory,Godrej garden city,Ahmedabad.",
    billFromPhone: "979796786",
    billTo: "Redq Inc.",
    billToEmail: "toFirst@agth.com",
    billToAddress: "Godrej garden city,Ahmedabad.",
    billToPhone: "757575233",
    items: [line("101-1", "Courge", 10, 9)],
  },
  {
    id: 102,
    status: "Delivered",
    orderDate: "",
    billFrom: "Pineapple.",
    billFromEmail: "pine@xabz.com",
    billFromAddress: "Godrej garden city,Ahmedabad.",
    billFromPhone: "979796787",
    billTo: "ME Inc.",
    billToEmail: "me@agth.com",
    billToAddress: "Ganesh glory,Ahmedabad.",
    billToPhone: "757575234",
    items: [line("102-1", "Courge", 10, 9)],
  },
  {
    id: 103,
    status: "Pending",
    orderDate: "",
    billFrom: "Incorporation.",
    billFromEmail: "inc@xabz.com",
    billFromAddress: "Garden city,Ahmedabad.",
    billFromPhone: "979796788",
    billTo: "Redirwed.",
    billToEmail: "red@agth.com",
    billToAddress: "Godrej city,Ahmedabad.",
    billToPhone: "757575235",
    items: [line("103-1", "Courge", 10, 9)],
  },
  {
    id: 104,
    status: "Shipped",
    orderDate: "",
    billFrom: "PineappleTimes.",
    billFromEmail: "times@xabz.com",
    billFromAddress: "Glory road,Ahmedabad.",
    billFromPhone: "979796789",
    billTo: "RFc.",
    billToEmail: "rfc@agth.com",
    billToAddress: "Soft park,Ahmedabad.",
    billToPhone: "757575236",
    items: [line("104-1", "Courge", 10, 9)],
  },
  {
    id: 105,
    status: "Delivered",
    orderDate: "",
    billFrom: "FortuneCreation",
    billFromEmail: "fortune@xabz.com",
    billFromAddress: "Creation street,Ahmedabad.",
    billFromPhone: "979796790",
    billTo: "Soft solution.",
    billToEmail: "soft@agth.com",
    billToAddress: "Solution avenue,Ahmedabad.",
    billToPhone: "757575237",
    items: [line("105-1", "Courge", 10, 9)],
  },
  {
    id: 106,
    status: "Shipped",
    orderDate: "",
    billFrom: "PineappleTimes.",
    billFromEmail: "times2@xabz.com",
    billFromAddress: "Glory road,Ahmedabad.",
    billFromPhone: "979796791",
    billTo: "RFc.",
    billToEmail: "rfc2@agth.com",
    billToAddress: "Soft park,Ahmedabad.",
    billToPhone: "757575238",
    items: [line("106-1", "Courge", 10, 9)],
  },
  {
    id: 107,
    status: "Delivered",
    orderDate: "",
    billFrom: "FortuneCreation",
    billFromEmail: "fortune2@xabz.com",
    billFromAddress: "Creation street,Ahmedabad.",
    billFromPhone: "979796792",
    billTo: "Soft solution.",
    billToEmail: "soft2@agth.com",
    billToAddress: "Solution avenue,Ahmedabad.",
    billToPhone: "757575239",
    items: [line("107-1", "Courge", 10, 9)],
  },
];

export function invoiceSubTotal(invoice: Pick<Invoice, "items">) {
  return invoice.items.reduce(
    (sum, item) => sum + item.unitPrice * item.units,
    0
  );
}

export function invoiceVat(subTotal: number) {
  return Math.round(subTotal * 0.1);
}

export function invoiceTotalCost(invoice: Pick<Invoice, "items">) {
  const sub = invoiceSubTotal(invoice);
  return sub + invoiceVat(sub);
}

export function formatInvoiceDate(d = new Date()) {
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
}

function cloneSeed(): Invoice[] {
  return INVOICE_SEED.map((inv) => ({
    ...inv,
    items: inv.items.map((item) => ({ ...item })),
  }));
}

function loadInvoices(): Invoice[] {
  if (typeof window === "undefined") return cloneSeed();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneSeed();
    const parsed = JSON.parse(raw) as Invoice[];
    if (!Array.isArray(parsed)) return cloneSeed();
    return parsed;
  } catch {
    return cloneSeed();
  }
}

function saveInvoices(list: Invoice[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

type InvoiceContextValue = {
  invoices: Invoice[];
  ready: boolean;
  getInvoice: (id: number) => Invoice | undefined;
  nextId: () => number;
  addInvoice: (draft: InvoiceDraft) => Invoice;
  updateInvoice: (id: number, draft: InvoiceDraft) => Invoice | undefined;
  deleteInvoice: (id: number) => void;
  deleteInvoices: (ids: number[]) => void;
};

const InvoiceContext = createContext<InvoiceContextValue | null>(null);

export function InvoiceProvider({ children }: { children: ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>(cloneSeed);
  const [ready, setReady] = useState(false);
  const skipPersist = useRef(true);

  useEffect(() => {
    setInvoices(loadInvoices());
    setReady(true);
    // Allow persist only after the loaded snapshot has been committed.
    queueMicrotask(() => {
      skipPersist.current = false;
    });
  }, []);

  useEffect(() => {
    if (skipPersist.current) return;
    saveInvoices(invoices);
  }, [invoices]);

  const getInvoice = useCallback(
    (id: number) => invoices.find((inv) => inv.id === id),
    [invoices]
  );

  const nextId = useCallback(() => {
    if (invoices.length === 0) return 101;
    return Math.max(...invoices.map((inv) => inv.id)) + 1;
  }, [invoices]);

  const addInvoice = useCallback(
    (draft: InvoiceDraft) => {
      const created: Invoice = {
        id: draft.id ?? nextId(),
        status: draft.status,
        orderDate: draft.orderDate || formatInvoiceDate(),
        billFrom: draft.billFrom,
        billFromEmail: draft.billFromEmail || "",
        billFromAddress: draft.billFromAddress,
        billFromPhone: draft.billFromPhone || "",
        billTo: draft.billTo,
        billToEmail: draft.billToEmail || "",
        billToAddress: draft.billToAddress,
        billToPhone: draft.billToPhone || "",
        items: draft.items.map((item) => ({ ...item })),
      };
      setInvoices((prev) => [...prev, created]);
      return created;
    },
    [nextId]
  );

  const updateInvoice = useCallback(
    (id: number, draft: InvoiceDraft) => {
      let updated: Invoice | undefined;
      setInvoices((prev) =>
        prev.map((inv) => {
          if (inv.id !== id) return inv;
          updated = {
            ...inv,
            status: draft.status,
            orderDate: draft.orderDate || inv.orderDate,
            billFrom: draft.billFrom,
            billFromEmail: draft.billFromEmail ?? inv.billFromEmail,
            billFromAddress: draft.billFromAddress,
            billFromPhone: draft.billFromPhone ?? inv.billFromPhone,
            billTo: draft.billTo,
            billToEmail: draft.billToEmail ?? inv.billToEmail,
            billToAddress: draft.billToAddress,
            billToPhone: draft.billToPhone ?? inv.billToPhone,
            items: draft.items.map((item) => ({ ...item })),
          };
          return updated;
        })
      );
      return updated;
    },
    []
  );

  const deleteInvoice = useCallback((id: number) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  }, []);

  const deleteInvoices = useCallback((ids: number[]) => {
    const remove = new Set(ids);
    setInvoices((prev) => prev.filter((inv) => !remove.has(inv.id)));
  }, []);

  const value = useMemo(
    () => ({
      invoices,
      ready,
      getInvoice,
      nextId,
      addInvoice,
      updateInvoice,
      deleteInvoice,
      deleteInvoices,
    }),
    [
      invoices,
      ready,
      getInvoice,
      nextId,
      addInvoice,
      updateInvoice,
      deleteInvoice,
      deleteInvoices,
    ]
  );

  return (
    <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>
  );
}

export function useInvoices() {
  const ctx = useContext(InvoiceContext);
  if (!ctx) {
    throw new Error("useInvoices must be used within InvoiceProvider");
  }
  return ctx;
}
