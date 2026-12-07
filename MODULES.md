# Sistem Modul KCSI Template

Template ini adalah **katalog modul**. Project baru cukup menyalakan modul yang dibutuhkan.

> File yang paling sering diedit: [`src/modules/enabled.ts`](./src/modules/enabled.ts)

---

## Kenapa ada sistem ini?

Tanpa registry, developer cenderung:

- menghapus folder secara manual → bentrok merge
- copy seluruh template → banyak kode mati
- edit sidebar di banyak tempat → mudah rusak

Dengan sistem modul:

1. Katalog ada di `registry.ts`
2. On/off di `enabled.ts`
3. Menu & proteksi URL otomatis

---

## File terkait

| File | Siapa yang edit? | Fungsi |
|------|------------------|--------|
| [`src/modules/enabled.ts`](./src/modules/enabled.ts) | **Semua developer project** | Nyalakan/matikan modul |
| [`src/modules/registry.ts`](./src/modules/registry.ts) | Maintainer / saat menambah modul | Katalog id, menu, route, kinds |
| [`src/modules/routes.ts`](./src/modules/routes.ts) | Saat menambah route | Path flat `ROUTES.*` (selaras registry) |
| [`src/modules/menu.ts`](./src/modules/menu.ts) | Jarang | Susunan grup sidebar |
| [`src/modules/access.ts`](./src/modules/access.ts) | Jarang | Helper enable-check |

---

## Quick start untuk project baru

### Langkah 1 — salin template

```bash
git clone <URL_REPO> my-app
cd my-app
npm install
```

### Langkah 2 — pilih modul

Edit `src/modules/enabled.ts`:

```ts
export const ENABLE_ALL_MODULES = false;

export const ENABLED_MODULES: ModuleId[] = [
  "dashboard",
  "contacts",
  "invoice",
  "table-basic",
  "auth",
];
```

### Langkah 3 — jalankan

```bash
npm run dev
```

Sidebar hanya menampilkan modul di daftar di atas.

---

## Mode showcase (semua modul)

```ts
export const ENABLE_ALL_MODULES = true;
```

Default di repo template. Cocok untuk demo / dokumentasi visual.

---

## Daftar Module ID

### HOME

| ID | Deskripsi |
|----|-----------|
| `dashboard` | Dashboard utama (`/`) |
| `dashboard2` | Dashboard alternatif |

### APPS

| ID | Deskripsi |
|----|-----------|
| `contacts` | Contacts |
| `blog` | Blog posts & detail |
| `ecommerce` | Shop, detail, list, checkout, add/edit product |
| `chats` | Chat |
| `users` | User profile v1 |
| `users2` | User profile v2 |
| `notes` | Notes |
| `calendar` | Calendar |
| `email` | Email |
| `tickets` | Tickets |
| `kanban` | Kanban |
| `invoice` | Invoice CRUD |

### PAGES / WIDGETS

| ID | Deskripsi |
|----|-----------|
| `casl` | Roll base access |
| `pricing` | Pricing |
| `account-settings` | Account settings |
| `faq` | FAQ |
| `widgets-cards` | Widget cards |
| `widgets-banners` | Widget banners |
| `widgets-charts` | Widget charts |

### FORMS

| ID | Deskripsi |
|----|-----------|
| `form-elements` | Autocomplete, button, checkbox, radio, date, slider, switch |
| `form-layout` | Form layouts |
| `form-horizontal` | Horizontal form |
| `form-vertical` | Vertical form |
| `form-custom` | Custom form |
| `form-wizard` | Wizard |
| `form-validation` | Validation |
| `tiptap` | Rich text editor UI |

### TABLES

| ID | Deskripsi |
|----|-----------|
| `table-basic` | Basic tables |
| `table-collapsible` | Collapsible |
| `table-enhanced` | Enhanced |
| `table-fixed-header` | Fixed header |
| `table-pagination` | Pagination |
| `table-search` | Search |

### AUTH

| ID | Deskripsi |
|----|-----------|
| `auth` | Login + Register |

---

## Perilaku saat modul dimatikan

| Area | Perilaku |
|------|----------|
| Sidebar | Item tidak muncul |
| URL langsung | Halaman **Module disabled** |
| Kode sumber | Tetap ada di repo (siap dinyalakan lagi) |

---

## Menambah modul bisnis baru

1. Buat UI: `src/components/modules/apps/MyFeatureApp.tsx`
2. Buat route: `src/app/(DashboardLayout)/apps/my-feature/page.tsx`
3. Daftarkan di `src/modules/registry.ts`
4. (Jika perlu) tambah `ModuleKind` + case di `ModuleViews.tsx`
5. Aktifkan di `enabled.ts`

Detail arsitektur: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)

---

## Contoh konfigurasi tim

### A. Internal tools (kontak + invoice)

```ts
ENABLE_ALL_MODULES = false
ENABLED_MODULES = ["dashboard", "contacts", "invoice", "auth"]
```

### B. UI kit forms & tables saja

```ts
ENABLE_ALL_MODULES = false
ENABLED_MODULES = [
  "dashboard",
  "form-elements",
  "form-validation",
  "table-basic",
  "table-pagination",
  "auth",
]
```

### C. Full demo (template)

```ts
ENABLE_ALL_MODULES = true
```

---

## Prinsip untuk tim

1. **Enable, jangan delete** — matikan via config  
2. **Modul utuh** — app + route + registry bersama  
3. **Satu sumber menu** — jangan hardcode sidebar  
4. **Template induk tetap bersih** — project turunan customize branding & API, bukan fork berantakan  
