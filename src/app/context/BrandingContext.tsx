"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "kcsi-brand-logo";
const REGISTER_HERO_KEY = "kcsi-register-heroes";
const MAX_BYTES = 1.5 * 1024 * 1024; // ~1.5MB after base64
const MAX_REGISTER_HEROES = 6;
const MAX_REGISTER_HERO_BYTES = 900 * 1024;

/** Default mark for light surfaces (dark green icon) */
export const DEFAULT_LOGO_ICON = "/images/logos/logo-icon.svg";
/** Same as icon — used by getLogoFull("light") */
export const DEFAULT_LOGO_DARK = "/images/logos/logo-icon.svg";
/** Light-colored icon for dark surfaces — used by getLogoFull("dark") */
export const DEFAULT_LOGO_LIGHT = "/images/logos/logo-icon-light.svg";
export const BRAND_NAME = "KCSI Template";

export const DEFAULT_REGISTER_HERO_IMAGES = [
  "/images/auth/login-architecture.jpg",
  "/images/auth/login-city-sky.jpg",
  "/images/auth/login-hero.jpg",
  "/images/auth/login-door-city.jpg",
  "/images/auth/login-door-shanghai.jpg",
];

type BrandingContextValue = {
  /** Custom uploaded logo as data URL, or null for default rocket mark */
  customLogo: string | null;
  /** True after localStorage has been read (avoids hydration flash) */
  ready: boolean;
  setCustomLogo: (dataUrl: string | null) => void;
  resetLogo: () => void;
  /** Resolve icon mark: custom upload or default icon */
  logoIcon: string;
  /** Resolve full wordmark for light/dark surfaces */
  getLogoFull: (mode?: "light" | "dark") => string;
  hasCustomLogo: boolean;
  /** Active register hero carousel sources (custom or defaults) */
  registerHeroImages: string[];
  hasCustomRegisterHeroes: boolean;
  addRegisterHero: (dataUrl: string) => void;
  removeRegisterHero: (index: number) => void;
  resetRegisterHeroes: () => void;
};

const BrandingContext = createContext<BrandingContextValue>({
  customLogo: null,
  ready: false,
  setCustomLogo: () => {},
  resetLogo: () => {},
  logoIcon: DEFAULT_LOGO_ICON,
  getLogoFull: () => DEFAULT_LOGO_DARK,
  hasCustomLogo: false,
  registerHeroImages: DEFAULT_REGISTER_HERO_IMAGES,
  hasCustomRegisterHeroes: false,
  addRegisterHero: () => {},
  removeRegisterHero: () => {},
  resetRegisterHeroes: () => {},
});

export const useBranding = () => useContext(BrandingContext);

function applyFavicon(href: string) {
  if (typeof document === "undefined") return;
  let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = href;
}

function parseStoredHeroes(raw: string | null): string[] | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const images = parsed.filter(
      (item): item is string =>
        typeof item === "string" &&
        (item.startsWith("data:image/") || item.startsWith("/images/")),
    );
    return images.length > 0 ? images.slice(0, MAX_REGISTER_HEROES) : null;
  } catch {
    return null;
  }
}

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const [customLogo, setCustomLogoState] = useState<string | null>(null);
  const [customRegisterHeroes, setCustomRegisterHeroes] = useState<string[] | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && stored.startsWith("data:image/")) {
        setCustomLogoState(stored);
        applyFavicon(stored);
      } else {
        applyFavicon(DEFAULT_LOGO_ICON);
      }
      setCustomRegisterHeroes(parseStoredHeroes(localStorage.getItem(REGISTER_HERO_KEY)));
    } catch {
      applyFavicon(DEFAULT_LOGO_ICON);
    }
    setReady(true);
  }, []);

  const setCustomLogo = useCallback((dataUrl: string | null) => {
    if (dataUrl) {
      // Rough size guard (base64 length ≈ bytes * 4/3)
      if (dataUrl.length > MAX_BYTES * 1.4) {
        throw new Error("Logo terlalu besar. Gunakan gambar di bawah 1.5MB.");
      }
      localStorage.setItem(STORAGE_KEY, dataUrl);
      setCustomLogoState(dataUrl);
      applyFavicon(dataUrl);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setCustomLogoState(null);
      applyFavicon(DEFAULT_LOGO_ICON);
    }
  }, []);

  const resetLogo = useCallback(() => {
    setCustomLogo(null);
  }, [setCustomLogo]);

  const persistRegisterHeroes = useCallback((next: string[] | null) => {
    if (!next || next.length === 0) {
      localStorage.removeItem(REGISTER_HERO_KEY);
      setCustomRegisterHeroes(null);
      return;
    }
    localStorage.setItem(REGISTER_HERO_KEY, JSON.stringify(next));
    setCustomRegisterHeroes(next);
  }, []);

  const addRegisterHero = useCallback((dataUrl: string) => {
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Gambar tidak valid.");
    }
    if (dataUrl.length > MAX_REGISTER_HERO_BYTES * 1.4) {
      throw new Error("Gambar terlalu besar. Gunakan file di bawah 900KB.");
    }
    setCustomRegisterHeroes((prev) => {
      const base = prev ?? [];
      if (base.length >= MAX_REGISTER_HEROES) return prev;
      const next = [...base, dataUrl];
      localStorage.setItem(REGISTER_HERO_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeRegisterHero = useCallback(
    (index: number) => {
      setCustomRegisterHeroes((prev) => {
        const base = prev ?? [];
        const next = base.filter((_, i) => i !== index);
        if (next.length === 0) {
          localStorage.removeItem(REGISTER_HERO_KEY);
          return null;
        }
        localStorage.setItem(REGISTER_HERO_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const resetRegisterHeroes = useCallback(() => {
    persistRegisterHeroes(null);
  }, [persistRegisterHeroes]);

  const value = useMemo<BrandingContextValue>(() => {
    const logoIcon = customLogo ?? DEFAULT_LOGO_ICON;
    const registerHeroImages =
      customRegisterHeroes && customRegisterHeroes.length > 0
        ? customRegisterHeroes
        : DEFAULT_REGISTER_HERO_IMAGES;

    return {
      customLogo,
      ready,
      setCustomLogo,
      resetLogo,
      logoIcon,
      getLogoFull: (mode = "light") => {
        if (customLogo) return customLogo;
        return mode === "dark" ? DEFAULT_LOGO_LIGHT : DEFAULT_LOGO_DARK;
      },
      hasCustomLogo: Boolean(customLogo),
      registerHeroImages,
      hasCustomRegisterHeroes: Boolean(customRegisterHeroes?.length),
      addRegisterHero,
      removeRegisterHero,
      resetRegisterHeroes,
    };
  }, [
    customLogo,
    customRegisterHeroes,
    ready,
    setCustomLogo,
    resetLogo,
    addRegisterHero,
    removeRegisterHero,
    resetRegisterHeroes,
  ]);

  return (
    <BrandingContext.Provider value={value}>{children}</BrandingContext.Provider>
  );
}

/** Read a File into a compressed JPEG/PNG data URL for storage */
export function fileToLogoDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("File harus berupa gambar (PNG, JPG, SVG, WEBP)."));
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      reject(new Error("Ukuran file maksimal 4MB."));
      return;
    }

    // Keep SVG as-is (small, crisp)
    if (file.type === "image/svg+xml") {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Gagal membaca file."));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result);
      const img = new Image();
      img.onload = () => {
        const max = 512;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(raw);
          return;
        }
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = () => reject(new Error("Gambar tidak valid."));
      img.src = raw;
    };
    reader.onerror = () => reject(new Error("Gagal membaca file."));
    reader.readAsDataURL(file);
  });
}

/** Compress a photo for register hero carousel storage */
export function fileToRegisterHeroDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("File harus berupa gambar (PNG, JPG, WEBP)."));
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      reject(new Error("Ukuran file maksimal 6MB."));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result);
      const img = new Image();
      img.onload = () => {
        const max = 1600;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(raw);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => reject(new Error("Gambar tidak valid."));
      img.src = raw;
    };
    reader.onerror = () => reject(new Error("Gagal membaca file."));
    reader.readAsDataURL(file);
  });
}
