# Cloudflare Pages Deployment Guide

## Setup via Cloudflare Dashboard

### 1. Login & Create Project

1. Login ke [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigasi ke **Workers & Pages** → **Create Application**
3. Pilih **Pages** tab
4. Klik **Connect to Git**
5. Authorize Cloudflare akses ke GitHub (jika belum)
6. Pilih repository: `adenaufal/wafir-app`

---

### 2. Build Settings

**PENTING:** Untuk API routes yang berfungsi, jangan pakai static export!

| Setting | Value |
|---------|-------|
| **Production branch** | `main` |
| **Framework preset** | `Next.js` |
| **Build command** | `npm run build` |
| **Build output directory** | `.next` (bukan `out`!) |
| **Root directory** | *(kosongkan)* |

> Cloudflare Pages akan otomatis deploy API routes (`/api/*`) sebagai **Pages Functions**.

---

### 3. Environment Variables

Tambahkan environment variables berikut di **Settings** → **Environment variables**:

| Variable | Value | Preview | Production |
|----------|-------|---------|------------|
| `NODE_ENV` | `production` | ✓ | ✓ |
| `ANTHROPIC_API_KEY` | `sk-ant-...` | ✓ | ✓ |
| `OPENAI_API_KEY` | `sk-...` | ✓ | ✓ |

> **Catatan:** Sesuaikan API key dengan yang digunakan di aplikasi (Anthropic atau OpenAI)

---

### 4. Deploy

1. Klik **Save and Deploy**
2. Cloudflare Pages akan mulai build (~2-5 menit)
3. Setelah selesai, aplikasi tersedia di: `https://wafir-app.pages.dev`

---

### 5. Custom Domain (Opsional)

1. Pergi ke **Custom domains** di project Pages
2. Klik **Set up a custom domain**
3. Masukkan domain Anda (misal: `wafir.id`)
4. Cloudflare akan auto-configure DNS

---

## Manual Deploy via CLI

Alternatif deploy manual tanpa Git connection:

```bash
# Install wrangler
npm install -g wrangler

# Login
npx wrangler login

# Build
npm run build

# Deploy
npx wrangler pages deploy out --project-name=wafir-app
```

---

## Automatic Deployments

Setelah connect GitHub:

- Push ke `main` → Auto deploy ke **Production**
- Pull request → Auto deploy ke **Preview URL**
- Setiap commit trigger new deployment

---

## Troubleshooting

### Troubleshooting

### Build Failed
- Cek **Build logs** di Deployment tab
- Pastikan semua dependencies terinstall
- Untuk API routes: build directory harus `.next`, bukan `out`

### 405 Method Not Allowed (API Error)
- Pastikan build output directory = `.next` (bukan `out`)
- API routes di Cloudflare Pages butuh **Pages Functions**, bukan static export
- Hapus deployment lama dan re-deploy dengan settings yang benar
- Pastikan `OPENAI_API_KEY` sudah diset di Environment Variables

### API Error / 500
- Verify environment variables di Settings
- Restart deployment setelah tambah env vars
- Cek logs di **Functions** → **Logs**

### 404 on Refresh
- Cloudflare Pages sudah handle SPA routing
- Pastikan `out/_redirects` ada jika perlu

---

## Links

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Next.js on Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-a-nextjs-site/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
