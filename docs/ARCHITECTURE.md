# Arsitektur KCSI Template

Dokumen ini menjelaskan bagaimana kode disusun agar tim mudah navigasi dan menambah fitur.

---

## Gambaran besar

```text
┌─────────────────────────────────────────────┐
│                 Browser                      │
└─────────────────────┬───────────────────────┘
                      │
┌─────────────────────▼───────────────────────┐
│  App Router (`src/app`)                      │
│  - (DashboardLayout): shell admin            │
│  - authentication: login / register          │
└─────────────────────┬───────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   Sidebar menu   Route page    Loading /
   (modules/)     (page.tsx)    nav overlay
        │             │
        └──────┬──────┘
               ▼
        ModulePage / App
               │
               ▼
        ModuleViews → *App.tsx
```

---

## Lapisan utama

### 1. Routing — `src/app`

- Memakai **Next.js App Router**
- Grup `(DashboardLayout)` membungkus halaman yang punya sidebar
- Tiap fitur punya `page.tsx` tipis yang biasanya memanggil `ModulePage` / app client
- **Jangan** taruh UI besar di sini — UI ada di `src/components`

### 2. Shell UI — layout

| Bagian | Path |
|--------|------|
| Sidebar | `src/app/(DashboardLayout)/layout/sidebar/` |
| Header | `src/app/(DashboardLayout)/layout/header/` |
| Footer | `src/app/(DashboardLayout)/layout/footer/` |
| Theme light | `src/utils/theme/DefaultColors.tsx` |
| Theme dark + accent | `src/app/context/ColorModeContext.tsx` |

### 3. Feature UI — `src/components`

| Folder | Isi |
|--------|-----|
| `components/modules/` | `ModulePage`, `ModuleViews`, `*App.tsx` per fitur |
| `components/dashboard/` | Widget dashboard utama |
| `components/dashboard2/` | Widget dashboard alternatif |
| `components/auth/` | AuthLogin, AuthRegister, RegisterHeroCharacter |
| `components/shared/` | AppLogo, PageContainer, Scrollbar, DashboardCard, Settings |
| `components/forms/` | CustomTextField & elemen form bersama |

### 4. Module system — `src/modules` ★

Inti template agar project baru tidak perlu menghapus folder secara manual.

| File | Peran |
|------|--------|
| `enabled.ts` | On/off modul (diedit developer project) |
| `registry.ts` | Sumber kebenaran: id, menu, route, kinds |
| `routes.ts` | Path URL flat (`ROUTES.*`) untuk navigasi |
| `menu.ts` | Generate item sidebar |
| `access.ts` | Cek apakah route/kind aktif |
| `index.ts` | Re-export publik |

Alur:

```text
enabled.ts ──► access.ts ──► menu.ts ──► Sidebar
                   │
                   └──► ModuleRouteGuard / ModulePage

registry.ts ──► routes.ts (ROUTES) ──► Link / router.push
```

---

## Konvensi penamaan

| Jenis | Pola | Contoh |
|-------|------|--------|
| Module ID | `kebab-case` | `form-validation`, `table-basic` |
| App component | `PascalCase` + `App` | `FormValidationApp.tsx` |
| Route folder | cocokkan URL | `forms/form-validation/page.tsx` |
| ModuleKind | `kebab-case` string union | `"invoice"`, `"tiptap"` |

---

## Menambah fitur (checklist arsitektur)

1. **UI** — `src/components/modules/apps/MyFeatureApp.tsx`
2. **Kind** — tambah di `moduleKinds.ts` + `inferModuleKind`
3. **View** — case baru di `ModuleViews.tsx`
4. **Route** — `src/app/(DashboardLayout)/.../page.tsx`
5. **Registry** — entri di `registry.ts` (group, href, routes, kinds)
6. **Routes** — tambah key di `routes.ts` (`ROUTES.*`) bila path dipakai di navigasi
7. **Enable** — masukkan id ke `ENABLED_MODULES` (jika tidak `ENABLE_ALL`)

Setelah itu menu dan guard akses mengikuti otomatis.

---

## Client vs Server

- Layout dashboard & kebanyakan app bersifat **Client Component** (`"use client"`) karena MUI + interaksi
- `page.tsx` tipis sebaiknya **tanpa** `"use client"` jika hanya me-render child yang sudah client
- Jangan impor hooks di Server Component

---

## Performa (dev vs prod)

| Mode | Perilaku |
|------|----------|
| `npm run dev` | Compile on-demand; menu pertama bisa lambat; ada indikator Compiling/Rendering |
| `npm run build && npm start` | Prebuild; navigasi jauh lebih cepat |

Gunakan Turbopack (`npm run dev`) untuk development sehari-hari.

---

## Batas tanggung jawab

| Boleh diubah bebas di project turunan | Hindari diubah sembarangan |
|--------------------------------------|----------------------------|
| `enabled.ts`, branding, API integration | Struktur `modules/` tanpa diskusi |
| App bisnis baru | Hardcode `MenuItems` manual |
| Copy theme colors | Duplikasi seluruh repo tiap mikro-fitur |
