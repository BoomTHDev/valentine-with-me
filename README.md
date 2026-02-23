# 💌 Valentine Not Say No

เว็บ Valentine's Day แบบ interactive — ถามว่า "Will you be my Valentine?" พร้อมปุ่ม **Yes** ที่โตขึ้นเรื่อยๆ และปุ่ม **No** ที่หนีไปทุกครั้งที่จะกด 😈

## ✨ Features

| Feature               | รายละเอียด                                                                          |
| --------------------- | ----------------------------------------------------------------------------------- |
| 🏃 ปุ่ม No หนีได้     | hover/touch ครั้งแรก → ปุ่มหลุดออกจากตำแหน่งเดิม แล้ว teleport ไปมุมต่างๆ ของหน้าจอ |
| 📈 ปุ่ม Yes โตขึ้น    | ทุกครั้งที่พยายามกด No → ปุ่ม Yes จะใหญ่ขึ้น (6 ระดับ)                              |
| 🎊 Celebration Screen | กด Yes → แสดง confetti animation + ข้อความยินดี                                     |
| 💕 Floating Hearts    | หัวใจลอยขึ้นจากล่างจอเป็น background animation (CSS-only, zero JS)                  |
| 📱 Responsive         | ใช้ได้ทุกขนาดหน้าจอ (375px → 1440px+)                                               |
| ♿ Accessible         | รองรับ keyboard navigation, focus-visible, aria-labels, prefers-reduced-motion      |
| 🔗 OG Image           | สร้าง OpenGraph image แบบ dynamic ผ่าน `next/og` สำหรับ social sharing              |

## 🎨 Design System

- **Style** — Claymorphism (soft 3D, chunky, bubbly)
- **Typography** — Fredoka (headings) + Nunito (body)
- **Colors** — Rose palette + Lavender accent
- **Animation** — GPU-accelerated (`transform`/`opacity`), respects `prefers-reduced-motion`

## 🛠 Tech Stack

- **Next.js 16** (App Router, React Server Components)
- **React 19**
- **TypeScript**
- **Vanilla CSS** (ไม่ใช้ CSS framework)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

เปิด [http://localhost:3000](http://localhost:3000) เพื่อดูผลลัพธ์

## 📁 Project Structure

```
src/app/
├── _components/
│   ├── FloatingHearts.tsx    # Server Component — static hearts animation (CSS-only)
│   └── ValentineCardClient.tsx # Client Component — interactive card + celebration
├── page.tsx                  # Server Component — compose RSC + client boundary
├── layout.tsx                # Root layout — fonts, metadata, viewport
├── globals.css               # Design system (claymorphism tokens, keyframes, responsive)
├── error.tsx                 # Error boundary (client component)
├── global-error.tsx          # Root error boundary (includes <html>/<body>)
├── not-found.tsx             # Custom 404 page
├── opengraph-image.tsx       # Dynamic OG image via next/og
└── robots.ts                 # SEO robots.txt
```

## 📐 Architecture

```
                    ┌──────────────────┐
                    │   layout.tsx     │  RSC — fonts, metadata
                    │   (Server)       │
                    └────────┬─────────┘
                             │
                    ┌────────┴─────────┐
                    │    page.tsx       │  RSC — compose components
                    │    (Server)       │
                    └──┬───────────┬───┘
                       │           │
          ┌────────────┴──┐  ┌────┴────────────────┐
          │ FloatingHearts│  │ ValentineCardClient  │
          │   (Server)    │  │     (Client)         │
          │  CSS-only     │  │  useState, events    │
          └───────────────┘  └──────────────────────┘
```

> RSC boundary แยกเฉพาะส่วนที่ต้อง interactive (`ValentineCardClient`) — ลด JS bundle ที่ส่งไป browser

## 🔧 Environment Variables

| Variable               | Description                    | Default                  |
| ---------------------- | ------------------------------ | ------------------------ |
| `NEXT_PUBLIC_BASE_URL` | Production URL สำหรับ OG image | `https://localhost:3000` |

## 📄 License

MIT
