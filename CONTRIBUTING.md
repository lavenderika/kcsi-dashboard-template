# Contributing — KCSI Template

Panduan singkat untuk tim yang mengembangkan atau memakai template ini.

---

## Sebelum mulai

1. Baca [README.md](./README.md) dan [MODULES.md](./MODULES.md)
2. Pastikan Node.js 20+ terpasang
3. Jalankan lokal:

```bash
npm install
npm run dev
```

---

## Alur kerja Git

```text
main          ← stabil / template resmi
 └─ feature/* ← fitur baru
 └─ fix/*     ← perbaikan bug
 └─ docs/*    ← dokumentasi
```

### Branch naming

| Jenis | Contoh |
|-------|--------|
| Fitur | `feature/invoice-export` |
| Bugfix | `fix/sidebar-active-state` |
| Docs | `docs/update-modules-guide` |

### Commit message (disarankan)

```text
feat: add invoice PDF export
fix: correct table pagination count
docs: clarify ENABLED_MODULES usage
chore: bump eslint config
```

---

## Aturan penting (wajib dibaca)

### 1. Jangan matikan modul dengan menghapus file

Gunakan `src/modules/enabled.ts`.

❌ Menghapus folder `apps/invoice` hanya agar tidak tampil di menu  
✅ `ENABLE_ALL_MODULES = false` + list tanpa `"invoice"`

### 2. Fitur baru = modul utuh

Minimal kelengkapan:

1. UI app di `src/components/modules/apps/`
2. Route di `src/app/(DashboardLayout)/...`
3. Entri di `src/modules/registry.ts`
4. Aktifkan di `enabled.ts` (jika tidak pakai `ENABLE_ALL_MODULES`)
5. Mapping view di `ModuleViews.tsx` (+ `moduleKinds.ts` jika perlu)

### 3. Jangan hardcode menu / path

- Sidebar dibangun dari registry. Edit `MenuItems.tsx` secara manual **tidak disarankan** (hanya memanggil `buildMenuItems()`).
- Navigasi pakai `import { ROUTES } from "@/modules"` — jangan hardcode `"/apps/..."` di banyak tempat.

### 4. Branding & tema

Ubah logo/warna lewat Settings di app atau lokasi resmi di README. Hindari hardcode warna acak di banyak komponen. Icon default light/dark: `public/images/logos/logo-icon.svg` & `logo-icon-light.svg`.

### 5. Letakkan UI di `src/components`

`src/app/**/page.tsx` sebaiknya tipis. Widget & form logic masuk `src/components/...`, bukan folder route.

---

## Checklist sebelum Pull Request

- [ ] `npm run lint` lulus (atau error lama yang tidak terkait perubahan Anda)
- [ ] `npm run dev` — menu & halaman terkait berjalan
- [ ] Jika menambah modul: registry + enabled + route + app sudah lengkap
- [ ] Tidak commit `node_modules/`, `.next/`, `.env*.local`
- [ ] PR menjelaskan **mengapa** perubahan dibuat (bukan hanya apa)

---

## Template Pull Request (salin ke deskripsi PR)

```markdown
## Ringkasan
- …

## Jenis perubahan
- [ ] Fitur
- [ ] Bugfix
- [ ] Dokumentasi
- [ ] Refactor / chore

## Modul terdampak
- contoh: `invoice`, `table-basic`

## Cara test
1. …
2. …

## Screenshot (jika UI)
```

---

## Butuh bantuan?

- Arsitektur: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- Modul: [MODULES.md](./MODULES.md)
- Tanya lead / maintainer template sebelum mengubah core layout secara besar
