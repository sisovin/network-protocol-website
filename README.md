# 📡 Network Protocol Website

**Tech Stack:** Next.js 15 · React 19 · TypeScript (TSX) · Shadcn UI · Tailwind CSS v4  
**Owner:** Sisovin  
**Purpose:** Visually and interactively educate users on core internet protocols using a clean, responsive, and onboarding-friendly web interface.

---

## 🧭 Project Overview

The Network Protocol Website is an interactive educational platform designed to demystify core networking protocols—**HTTPS, DNS, TCP, UDP, SMTP, DHCP, WebSocket**—using visual storytelling and intuitive UI components. Built with modern web technologies, the site prioritizes clarity, accessibility, and cultural relevance for a global audience.

---

## 🧱 Architecture & Folder Structure

```plaintext
/network-protocol-website
├── app/                         # Next.js 15 App Router
│   ├── layout.tsx              # Global layout wrapper
│   ├── page.tsx                # Homepage
│   └── protocols/              # Individual protocol pages
│       ├── https.tsx
│       ├── dns.tsx
│       ├── tcp.tsx
│       ├── udp.tsx
│       ├── smtp.tsx
│       ├── dhcp.tsx
│       └── websocket.tsx
├── components/                 # Reusable UI components
│   ├── ProtocolCard.tsx
│   ├── FlowDiagram.tsx
│   ├── Legend.tsx
│   └── Tooltip.tsx
├── styles/                     # Tailwind CSS config and custom styles
│   └── globals.css
├── lib/                        # Utility functions (e.g., protocol metadata)
├── public/                     # Static assets (icons, diagrams)
├── shadcn/                     # Shadcn UI components
├── tailwind.config.ts         # Tailwind v4 setup
└── tsconfig.json              # TypeScript config
```

---

## 🎨 Design Principles

- **Visual-first onboarding:** Protocols are introduced via color-coded cards and flow diagrams.
- **Cultural relevance:** Icons and examples localized where appropriate.
- **Accessibility:** WCAG-compliant contrast, keyboard navigation, and screen reader support.
- **Responsiveness:** Mobile-first layout with adaptive stacking and collapsible sections.

---

## 🔄 User Flow & Page Mapping

| Page / Section       | Purpose                                      | User Flow Description |
|----------------------|----------------------------------------------|----------------------|
| `/` Homepage         | Overview of all protocols                    | Scrollable grid of ProtocolCards with hover tooltips |
| `/protocols/[name]`  | Deep dive into each protocol                 | Click → Expand → View use cases, diagrams, and client-server flow |
| `FlowDiagram`        | Visual map of protocol relationships         | Interactive SVG with arrows and legends |
| `Legend`             | Color-coded explanation of icons and flows   | Anchored sidebar or modal |
| `Tooltip`            | Micro-onboarding for each protocol           | Hover or tap to reveal quick facts |

---

## 🧩 Component Breakdown

### `ProtocolCard.tsx`
- Displays protocol name, icon, and summary.
- Color-coded by protocol type (e.g., secure, real-time, config).
- Clickable → navigates to detailed page.

### `FlowDiagram.tsx`
- SVG-based diagram showing client-server relationships.
- Arrows, icons, and labels for each protocol.
- Responsive and zoomable.

### `Legend.tsx`
- Explains color codes, icons, and flow directions.
- Supports onboarding and cross-team clarity.

### `Tooltip.tsx`
- Lightweight hover/tap component.
- Used for quick onboarding facts.

---

## 🧠 Protocol Metadata

All protocols are defined with metadata for dynamic rendering:

```tsx
export const protocols = [
  {
    name: "HTTPS",
    description: "Secure website browsing, secure API communication",
    direction: "Client ↔ Server",
    color: "blue",
    icon: "/icons/https.svg",
  },
  // ... other protocols
];
```

---

## 🛠️ Development Notes

- **Routing:** Next.js 15 App Router with dynamic segments for protocols.
- **Styling:** Tailwind CSS v4, custom theme extensions for protocol colors.
- **UI Library:** Shadcn for modals, cards, tooltips, and tabs.
- **Type Safety:** Full TSX typing for props, metadata, and component interfaces.

---

## 📈 Business & Educational Impact

| Feature               | User Benefit                              | Business Goal |
|----------------------|--------------------------------------------|--------------|
| Visual protocol map  | Faster understanding of internet layers    | Reduce onboarding time for new devs |
| Interactive cards    | Engaging learning experience               | Increase site retention and shareability |
| Modular components   | Easy to extend with new protocols          | Scalable documentation platform |
| Accessible design    | Inclusive for global audiences             | Broaden reach and usability |

---

## ✅ Launch Checklist

- [ ] Tailwind v4 theme finalized
- [ ] Protocol metadata validated
- [ ] FlowDiagram component tested on mobile
- [ ] Accessibility audit complete
- [ ] Protocol pages populated
- [ ] SEO metadata added

---

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view in your browser.

---

## 🤝 Contributing

Contributions are welcome! Please open issues or pull requests for feature suggestions, bug fixes, or protocol additions.

---

## 📄 License

[MIT](LICENSE)

---

**Built and maintained by Sisovin.**
