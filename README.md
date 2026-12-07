# KCSI Template

Template **admin dashboard** internal untuk tim KCSI — basis siap pakai untuk project Next.js baru.

Dibangun dengan **Next.js (App Router)**, **MUI 9**, dan **TypeScript**. Katalog modul bisa dinyalakan/dimatikan dari satu file, tanpa menghapus folder atau menduplikasi seluruh template.

---

## Daftar isi

- [Fitur utama](#fitur-utama)
- [Tech stack](#tech-stack)
- [Prasyarat](#prasyarat)
- [Quick start](#quick-start)
- [Cara pakai sebagai template](#cara-pakai-sebagai-template)
- [Struktur folder](#struktur-folder)
- [Routes terpusat](#routes-terpusat)
- [Script npm](#script-npm)
- [Branding & tema](#branding--tema)
- [Dokumentasi lain](#dokumentasi-lain)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

---

## Fitur utama

- Layout admin (sidebar, header, footer) siap pakai
- Katalog modul: Apps, Forms, Tables, Widgets, Auth, dll.
- **Module switchboard** — on/off fitur dari `src/modules/enabled.ts`
- **Routes flat** — path URL terpusat di `src/modules/routes.ts`
- Auth login / register (animasi, carousel register, branding)
- Settings admin: upload logo, accent color, gambar register
- i18n shell EN / ID
- Light / dark mode (teks & scrollbar menyesuaikan)
- Loading overlay saat navigasi menu
- Asset lokal (logo, avatar, produk) — tidak bergantung CDN luar

---

## Tech stack

| Layer | Teknologi |
|--------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | MUI 9 + Emotion |
| Ikon | Tabler Icons, Iconify (Solar) |
| Chart | ApexCharts |
| Bahasa | TypeScript |
| Package manager | npm |

---

## Prasyarat

- Node.js **20+** (disarankan LTS)
- npm 10+

---

## Quick start

```bash
# 1. Clone repo KCSI (bukan remote template vendor lama)
git clone <URL_REPO_KCSI> kcsi-admin
cd kcsi-admin

# 2. Install dependency
npm install

# 3. Development (Turbopack)
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

> Saat `dev`, *Compiling / Rendering* di kunjungan pertama ke menu adalah normal. Untuk performa mirip production:
>
> ```bash
> npm run build
> npm start
> ```

### Login demo

Halaman auth ada di `/authentication/login` dan `/authentication/register`.  
Template ini **tidak mengikat API auth nyata** — sesuaikan ke backend Anda saat membangun project.

---

## Cara pakai sebagai template

### Alur yang disarankan

1. **Clone / fork** repo ini sebagai basis project baru  
2. Pastikan **remote GitHub** mengarah ke org/repo KCSI (bukan template vendor)  
3. Edit **`src/modules/enabled.ts`** — pilih modul yang dipakai  
4. Sesuaikan branding lewat **Settings** di app, atau file di `public/images/logos/`  
5. Tambah fitur bisnis sebagai **modul baru** (lihat [MODULES.md](./MODULES.md))

### Contoh: project lean

```ts
// src/modules/enabled.ts
export const ENABLE_ALL_MODULES = false;

export const ENABLED_MODULES = [
  "dashboard",
  "contacts",
  "invoice",
  "auth",
];
```

Restart `npm run dev`. Sidebar hanya menampilkan modul aktif. URL modul yang dimatikan menampilkan **Module disabled**.

### Mode showcase (semua modul)

```ts
export const ENABLE_ALL_MODULES = true;
```

Default di repo template agar seluruh demo terlihat.

---

## Struktur folder

```text
kcsi-admin/
├── public/                      # Asset statis (logo, gambar)
├── src/
│   ├── app/                     # Next.js App Router — page.tsx & layout
│   │   ├── (DashboardLayout)/   # Shell admin + route pages
│   │   │   ├── layout/          # Sidebar, header, footer
│   │   │   ├── apps/            # Route apps
│   │   │   ├── forms/           # Route forms
│   │   │   ├── tables/          # Route tables
│   │   │   └── …
│   │   ├── authentication/      # Login / register pages
│   │   └── context/             # Branding, locale, color mode, dashboard
│   ├── components/              # UI (bukan route)
│   │   ├── auth/                # AuthLogin, AuthRegister, …
│   │   ├── dashboard/           # Widget dashboard 1
│   │   ├── dashboard2/          # Widget dashboard 2
│   │   ├── forms/               # CustomTextField, …
│   │   ├── modules/             # ModulePage, *App.tsx per fitur
│   │   └── shared/              # AppLogo, PageContainer, Scrollbar, …
│   ├── modules/                 # ★ Registry + enable + routes
│   │   ├── enabled.ts           # ← edit untuk pilih modul
│   │   ├── registry.ts          # Katalog modul (menu, route, kinds)
│   │   ├── routes.ts            # Path URL flat (ROUTES.*)
│   │   ├── menu.ts              # Builder sidebar
│   │   └── access.ts            # Helper akses modul
│   ├── i18n/                    # EN / ID
│   └── utils/                   # Theme & utilitas
├── MODULES.md
├── CONTRIBUTING.md
└── docs/
    └── ARCHITECTURE.md
```

**Konvensi:** `src/app` = routing; `src/components` = UI; `src/modules` = konfigurasi katalog.

---

## Routes terpusat

Hindari hardcode string path. Pakai:

```ts
import { ROUTES } from "@/modules";

router.push(ROUTES.apps.contacts);
<Link href={ROUTES.auth.login} />
```

Sumber: [`src/modules/routes.ts`](./src/modules/routes.ts) (diselaraskan dengan `registry.ts`).

---

## Script npm

| Command | Keterangan |
|---------|------------|
| `npm run dev` | Development (Turbopack) |
| `npm run dev:webpack` | Development (Webpack fallback) |
| `npm run build` | Build production |
| `npm start` | Jalankan hasil build |
| `npm run lint` | ESLint |

---

## Branding & tema

| Item | Cara / lokasi |
|------|----------------|
| Logo default (icon light/dark) | `public/images/logos/logo-icon.svg`, `logo-icon-light.svg` |
| Upload logo runtime | Settings di app (tersimpan di `localStorage`) |
| Accent color | Settings → palette / `ColorModeContext` |
| Gambar register carousel | Settings → Register images |
| Title HTML | `src/app/layout.tsx` |
| Tema MUI | `src/utils/theme/` + `src/app/context/ColorModeContext.tsx` |

---

## Dokumentasi lain

| Dokumen | Isi |
|---------|-----|
| [MODULES.md](./MODULES.md) | Enable/disable modul, daftar ID, menambah modul |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Branch, commit, checklist PR |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Arsitektur & konvensi kode |

---

## Kontribusi

Baca [CONTRIBUTING.md](./CONTRIBUTING.md) sebelum membuka PR.

1. Branch dari `main` (`feature/*`, `fix/*`, `docs/*`)  
2. Perubahan terfokus  
3. `npm run lint` + cek browser  
4. PR dengan ringkasan jelas (template di `.github/PULL_REQUEST_TEMPLATE.md`)

---

## Lisensi

Internal **KCSI**. Jangan publikasikan asset/kode sensitif ke repo publik tanpa izin.

> Repo ini diturunkan dari template UI open/source sebagai basis visual, lalu dikustomisasi untuk kebutuhan KCSI. Pastikan remote Git mengarah ke organisasi KCSI sebelum `git push`.
