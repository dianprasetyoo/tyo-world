import type { Project } from "@/types";

/**
 * Portfolio projects, shown in this order.
 *
 * To add a project: append an entry, put its images in /public/projects/<slug>/,
 * and list them in `images` (the first one is the cover). Any number of images works.
 * The placeholder SVGs in /public/projects can be replaced with real screenshots.
 */
export const projects: Project[] = [
  {
    slug: "roaminrabbit",
    title: "RoaminRabbit",
    tagline: "Travel eSIMs, partner tools, and an internal ERP — one frontend foundation.",
    sector: "Travel eSIM commerce",
    period: "2025 — Present",
    role: "Senior Frontend Developer",
    company: "RoaminRabbit",
    platforms: ["Web"],
    stack: ["Next.js", "NestJS", "TanStack Query"],
    summary:
      "Three web applications under one product suite: customer-facing travel eSIM discovery and purchasing, partner-facing workflows, and internal ERP tools for the operations team.",
    description: [
      "RoaminRabbit sells digital travel eSIMs. Behind the storefront sit two more products: a portal for partners and an ERP the operations team uses every day.",
      "I designed the frontend architecture and the shared application foundation for all three, so they follow the same structure and development patterns and can evolve together instead of drifting apart.",
    ],
    highlights: [
      "Designed the frontend architecture shared by three web applications",
      "Reusable, maintainable structure across the product suite",
      "Consistent structure and patterns so the three apps evolve together",
    ],
    images: [],
    apps: [
      {
        id: "customer",
        name: "Customer storefront",
        shortName: "Customer",
        audience: "Travellers buying eSIMs",
        summary:
          "Designed and implemented the frontend architecture for customer-facing travel eSIM applications using modern frontend technologies, building reusable components and scalable structures to support eSIM discovery, purchasing flows, and a seamless customer experience.",
        stack: ["Next.js", "NestJS", "TanStack Query"],
        highlights: [
          "Destination search and eSIM plans by data and days",
          "Currency switch, coupons, and an order summary",
          "Checkout with cards, virtual accounts, digital wallets, QRIS, and PayPal",
        ],
        images: [
          {
            src: "/projects/roaminrabbit/customer-home.webp",
            alt: "RoaminRabbit storefront home with a destination search and a campaign video",
            caption: "Home",
            frame: "browser",
            width: 1600,
            height: 831,
            blurDataURL:
              "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoQAAgAA4BaJZACdAD0uFunoAD+9Qcrv/ZHMzKmIJxTgy+ITz4ceEMRiBWpFfb3gfAom1/698pKyYVvw4qEYLSOzG9ffeXDIvUerTOAAAA=",
          },
          {
            src: "/projects/roaminrabbit/customer-plans.webp",
            alt: "Asia eSIM page listing data plans by size, duration, and price, with network and coverage tags",
            caption: "Plans",
            frame: "browser",
            width: 1600,
            height: 832,
            blurDataURL:
              "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoQAAgAA4BaJaQAApy2saYAAP7obV0G+1Hd1rbSp6I5MdvyU0AAAA==",
          },
          {
            src: "/projects/roaminrabbit/customer-checkout.webp",
            alt: "Secure checkout with payment methods, coupons, and an order summary",
            caption: "Checkout",
            frame: "browser",
            width: 1600,
            height: 827,
            blurDataURL:
              "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADwAQCdASoQAAgAA4BaJaQAAxf83PWKUwAA/vcRkNWdRNgyziRdzVMdSpQIAA==",
          },
        ],
      },
      {
        id: "partner",
        name: "Partner portal",
        shortName: "Partner",
        audience: "Resellers and business partners",
        summary:
          "Designed and established the frontend architecture for partner-facing web applications, developing reusable foundations and maintainable components to support partner workflows, product and pricing management, order tracking, and account operations.",
        stack: ["Next.js", "NestJS", "TanStack Query"],
        highlights: [
          "eSIM inventory with status, data usage, filters, and CSV export",
          "White-label eSIM delivery emails with the partner's own branding",
          "A partner storefront with its own domain, branding, and performance analytics",
        ],
        images: [
          {
            src: "/projects/roaminrabbit/partner-inventory.webp",
            alt: "Partner eSIM inventory table with search, sorting, filters, CSV export, plan, status, and data usage per eSIM",
            caption: "eSIM inventory",
            frame: "browser",
            width: 1600,
            height: 828,
            blurDataURL:
              "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAAAwAQCdASoQAAgAA4BaJaQAA3AA/vQ+K1KEAuX9xvATgAAA",
          },
          {
            src: "/projects/roaminrabbit/partner-esim-delivery.webp",
            alt: "White-label eSIM delivery settings with company name, logo, brand color, and links, next to a live email preview",
            caption: "eSIM delivery",
            frame: "browser",
            width: 1600,
            height: 832,
            blurDataURL:
              "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoQAAgAA4BaJaQAAuTwiGAAAP71BoXKX1tZbbl3O+gm0WmH7YryAAAA",
          },
          {
            src: "/projects/roaminrabbit/partner-storefront-setup.webp",
            alt: "Partner storefront setup with products, a free and a custom domain, branding, and store content",
            caption: "Storefront setup",
            frame: "browser",
            width: 1600,
            height: 834,
            blurDataURL:
              "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAAAwAQCdASoQAAgAA4BaJaQAA3AA/vS0b+CMnRP3Y8z6/ALgAAA=",
          },
          {
            src: "/projects/roaminrabbit/partner-storefront-performance.webp",
            alt: "Storefront performance dashboard with orders, earnings, sessions, conversion, margins, and a sessions chart",
            caption: "Storefront performance",
            frame: "browser",
            width: 1600,
            height: 835,
            blurDataURL:
              "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAACQAQCdASoQAAgAA4BaJaQAAp2flQAA/vZjHxEUzcHksYAA",
          },
        ],
      },
      {
        id: "erp",
        name: "Internal ERP",
        shortName: "ERP",
        audience: "The operations team",
        summary:
          "Architected and developed internal ERP web applications, establishing consistent frontend structures and reusable components to support operational workflows, business dashboards, inventory management, and other internal business processes.",
        stack: ["Next.js", "NestJS", "TanStack Query"],
        highlights: [
          "Partner payments with approval statuses, and payouts",
          "Packages, pricing configuration, and a pricing engine",
          "Orders and bulk sales with invoices and payment status",
          "Promo codes and KOLs, content, and events",
        ],
        images: [
          {
            src: "/projects/roaminrabbit/erp-partner-payments.webp",
            alt: "ERP partner management with payments received from partners, filtered by approval status",
            caption: "Partner payments",
            frame: "browser",
            width: 1600,
            height: 826,
            blurDataURL:
              "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAABQAQCdASoQAAgAA4BaJZwABdUAAP7xZUPoz++c3k7RcaJeAAA=",
          },
          {
            src: "/projects/roaminrabbit/erp-promo-codes.webp",
            alt: "ERP promo management listing promo codes with platform, discount, usage, spend, bulk upload, and PDF downloads",
            caption: "Promo codes",
            frame: "browser",
            width: 1600,
            height: 834,
            blurDataURL:
              "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAABQAQCdASoQAAgAA4BaJZwABAAAAP7xC46gzbG6pVjD+iXgAAA=",
          },
          {
            src: "/projects/roaminrabbit/erp-bulk-orders.webp",
            alt: "ERP sales management with bulk orders, invoice numbers, payment status, and due dates",
            caption: "Bulk orders",
            frame: "browser",
            width: 1600,
            height: 827,
            blurDataURL:
              "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAABQAQCdASoQAAgAA4BaJZwABdUAAP7xXbrsJmgslYz7XoRE21CAAA==",
          },
        ],
      },
    ],
  },
  {
    slug: "sawitpro",
    title: "SawitPRO",
    tagline: "Plantation operations, tracked from the browser.",
    sector: "Agritech · Plantation management",
    period: "2024 — 2025",
    role: "Senior Web Engineer",
    company: "SawitPRO",
    platforms: ["Web"],
    stack: ["React", "Nx Monorepo", "Golang (backend)"],
    summary:
      "A web application for plantation management: operational activity tracking, resource management, and monitoring workflows.",
    description: [
      "SawitPRO helps plantations run their day-to-day operations. I developed and maintained the React web application that tracks field activities, manages resources, and monitors operations.",
      "I also contributed to an Nx monorepo boilerplate that standardized how new applications were set up, keeping projects consistent. The frontend worked alongside Golang backend services.",
    ],
    highlights: [
      "Operational activity tracking and monitoring workflows",
      "Resource management features",
      "Nx monorepo boilerplate to standardize application setup",
      "Harvest activity map of plantation blocks, filtered by date, foreman, harvester, and block",
      "Harvest rotation calendar per block, with foreman schedules created in bulk",
      "Harvest reports for bunches, loose fruit, hauling, and field grading, by day and month to date",
    ],
    images: [
      {
        src: "/projects/sawitpro/harvest-map.webp",
        alt: "Harvest activity map with plantation blocks drawn over the area, filters for date, foreman, harvester, and block, and totals for bunches harvested and harvesters",
        caption: "Harvest map",
        frame: "browser",
        width: 1600,
        height: 827,
        blurDataURL:
          "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADwAQCdASoQAAgAA4BaJYwAAvh3WhQkDwAA/vdVPFBBSekh4UFTzzASKEufTtWYj6VFAOAA",
      },
      {
        src: "/projects/sawitpro/harvest-rotation.webp",
        alt: "Harvest rotation calendar showing each block's area and planting year, with harvest rounds marked day by day",
        caption: "Harvest rotation",
        frame: "browser",
        width: 1600,
        height: 838,
        blurDataURL:
          "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAAAwAQCdASoQAAgAA4BaJaQAA3AA/vPLzlDiTWqy0Hzzla/BhKAAAA==",
      },
      {
        src: "/projects/sawitpro/harvest-report.webp",
        alt: "Monthly harvest report with daily and month-to-date fresh fruit bunches, loose fruit, loads hauled, and field grading",
        caption: "Harvest report",
        frame: "browser",
        width: 1600,
        height: 858,
        blurDataURL:
          "data:image/webp;base64,UklGRiwAAABXRUJQVlA4ICAAAAAwAQCdASoQAAgAA4BaJaQAA3AA/vOUpWUTcw6zgkIAAA==",
      },
    ],
  },
  {
    slug: "sinbad",
    title: "Sinbad",
    tagline: "B2B commerce and supply chain, on mobile and web.",
    sector: "B2B commerce · Supply chain",
    period: "2020 — 2024",
    role: "Associate Software Engineer → Software Engineer Specialist",
    company: "Sinbad",
    platforms: ["Mobile", "Web"],
    stack: ["React Native", "React", "Next.js", "Golang (backend)"],
    summary:
      "Mobile and web applications for B2B commerce and distribution: the Sinbad and Sinbako apps, Seller Center, and Admin Panel.",
    description: [
      "Sinbad connects retailers, sellers, and distributors. Over four years I worked across its product ecosystem: the Sinbad and Sinbako mobile apps for buyers, the Seller Center for sellers, and the Admin Panel for internal operations.",
      "I built and maintained user-facing features with React Native, React, and Next.js, integrated them with backend services, and worked with cross-functional teammates on commerce and distribution workflows.",
    ],
    highlights: [
      "Sinbad and Sinbako mobile apps (React Native)",
      "Seller Center and Admin Panel web apps (React, Next.js)",
      "Commerce and distribution flows for buyers, sellers, and operations",
      "Buyer app for shop owners: search, promos, categories, and recommendations for restocking",
      "Cart grouped by supplier, with stock limits and vouchers at checkout",
      "Help center, store profile completion, and guided tours for new users",
      "Grew from Associate Software Engineer to Software Engineer Specialist",
    ],
    images: [
      {
        src: "/projects/sinbad/home.webp",
        alt: "Sinbad buyer app home with search, a promo banner, product categories, and recommended products",
        caption: "Home",
        fit: "contain",
        frame: "phone",
        width: 384,
        height: 822,
        blurDataURL:
          "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAABQAgCdASoJABAAA4BaJQBOkBvk/wNwDqBgRvAA/uhRSGlvYMpkSz+48sAi/J8FcItaLG6ETkNUh3PSEDmcuWOu75z6UXihwgzAPXd7ohgAAA==",
      },
      {
        src: "/projects/sinbad/home-coachmark.webp",
        alt: "Guided tour on the home screen pointing shop owners to product search",
        caption: "Guided tour",
        fit: "contain",
        frame: "phone",
        width: 378,
        height: 822,
        blurDataURL:
          "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADQAQCdASoJABAAA4BaJQBOgCHg3xcAEAD+7lF130W8q0yDGPVPFBQ/yWap9CZTEQcj3U8sI2EnOESP2IkSO75JIlqIAA==",
      },
      {
        src: "/projects/sinbad/cart.webp",
        alt: "Cart grouped by supplier, with remaining stock, quantity controls, a voucher, and checkout",
        caption: "Cart",
        fit: "contain",
        frame: "phone",
        width: 406,
        height: 844,
        blurDataURL:
          "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoJABAAA4BaJZwAAxf8U8FhXQAA/vYUFQRC2p3/7PPj4Wh3OUaHE8xBzv1HPWejAOAAAA==",
      },
      {
        src: "/projects/sinbad/help-center.webp",
        alt: "Help center with topic search, frequently asked questions, help topics, and a contact button",
        caption: "Help center",
        fit: "contain",
        frame: "phone",
        width: 388,
        height: 842,
        blurDataURL:
          "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACwAQCdASoJABAAA4BaJYwC7ADZhNIAAP7zqp2x7WnfRBoWDsXuxL7dpXzjwmLXMo6CxdAA",
      },
      {
        src: "/projects/sinbad/profile.webp",
        alt: "Store profile with checklists to complete owner and shop data before upgrading the account",
        caption: "Store profile",
        fit: "contain",
        frame: "phone",
        width: 380,
        height: 846,
        blurDataURL:
          "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAABwAQCdASoJABAAA4BaJZ2R5AGIAAD+9A2/fxJnTtJ7bP1CAAA=",
      },
      {
        src: "/projects/sinbad/profile-coachmark.webp",
        alt: "Guided tour on the profile screen explaining where to fill in shop data",
        caption: "Profile tour",
        fit: "contain",
        frame: "phone",
        width: 374,
        height: 832,
        blurDataURL:
          "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoJABAAA4BaJZQCdAEOzBuJgAD+45s9+pVzkyJ0EFCeyq62n4o/Z5n4YGnTzEp+UgsC+tzAAAA=",
      },
      {
        src: "/projects/sinbad/splash.webp",
        alt: "Sinbad splash screen with the duck mascot and the line Stok Aman, Jualan Nyaman",
        caption: "Splash",
        fit: "contain",
        frame: "phone",
        width: 382,
        height: 826,
        blurDataURL:
          "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAQCdASoJABAAA4BaJbACdADco2QK8AD7ck3S7Bs0ruL0BU1ggLktMcu3QQwchzH81/58vmpVQ53+hDQ/Q55z9eLeapMf95H+0dzzhQrIqAAA",
      },
      {
        src: "/projects/sinbad/onboarding.webp",
        alt: "Onboarding screen about the best prices from suppliers, with sign-in and sign-up buttons",
        caption: "Onboarding",
        fit: "contain",
        frame: "phone",
        width: 494,
        height: 1088,
        blurDataURL:
          "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAwAgCdASoJABAAA4BaJYwC7H8AE6M5g5j0wAD+9VkwNZou5AEU+YnRoPuZziCa81o3o2ah734OWpZU4cbZBRMM4ZuKLGejD1UTpY9RwioCehxAAAA=",
      },
    ],
  },
  {
    slug: "e-kan",
    title: "E-Kan",
    tagline: "Digital procurement between fish suppliers and buyers.",
    sector: "Fisheries · B2B procurement",
    // TODO: add period and role.
    platforms: ["Mobile", "Web"],
    stack: ["React Native", "React", "Golang (backend)"],
    summary:
      "A cross-platform B2B application supporting digital purchasing transactions between fish suppliers and buyers.",
    description: [
      "E-Kan moves fish procurement online, letting suppliers and buyers complete purchasing transactions digitally on mobile and web.",
    ],
    highlights: [
      "Cross-platform purchasing flows for suppliers and buyers",
      "Ordering fresh fish by weight and size, delivered to the buyer's stall",
      "Delivery date and time slots, with cash on delivery",
      "E-kan points, promo codes, and vouchers at checkout",
    ],
    images: [
      {
        src: "/projects/e-kan/home.webp",
        alt: "E-kan home with fish search, delivery area, promo banners, voucher and points, and today's specials",
        caption: "Home",
        fit: "contain",
        frame: "phone",
        width: 526,
        height: 1162,
        blurDataURL:
          "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAwAgCdASoJABAAA4BaJZgC7AEXfqy0rkNcAAD+9OeAEii9Kbh9roGTYmPyKVEHI/HwbyovtlkhJGt2UNrNfysPtZLWYEJATiFOXyGRKSX7bGy1z18DZyuDrdEAAA==",
      },
      {
        src: "/projects/e-kan/product-detail.webp",
        alt: "Catfish product page with photos, description, rating, free delivery, price per kilogram, quantity, and size",
        caption: "Product detail",
        fit: "contain",
        frame: "phone",
        width: 378,
        height: 1164,
        blurDataURL:
          "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACQAQCdASoJABAAA4BaJZwAAupOCAAA+OXtywPpJjpX/SYtU0PtuZrH3pqLJcLvlwgAAA==",
      },
      {
        src: "/projects/e-kan/cart.webp",
        alt: "Cart with delivery address, delivery date and time slots, items, e-kan points, and cash on delivery total",
        caption: "Cart & delivery slots",
        fit: "contain",
        frame: "phone",
        width: 498,
        height: 1246,
        blurDataURL:
          "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoJABAAA4BaJZQC7AEOzDq9fUAA/vU3PVoKa5t1OEJWH3P+00VjNeTGami54aioAAA=",
      },
      {
        src: "/projects/e-kan/promo.webp",
        alt: "Promo screen to enter a code or pick a points promo before checkout",
        caption: "Promos & points",
        fit: "contain",
        frame: "phone",
        width: 520,
        height: 1150,
        blurDataURL:
          "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAACQAQCdASoJABAAA4BaJaQAAvdoSQAA/vObdvEIp6xE4uXAAAA=",
      },
      {
        src: "/projects/e-kan/onboarding.webp",
        alt: "Onboarding screen welcoming catfish stall owners to E-kan",
        caption: "Onboarding",
        fit: "contain",
        frame: "phone",
        width: 576,
        height: 1292,
        blurDataURL:
          "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoJABAAA4BaJZQC7ADcWAp1AaAA/vc+oAy/wahmRUPVskiqQq62Fk4bt1h9BXvKftozB6r7Z+9iYWAAAAA=",
      },
      {
        src: "/projects/e-kan/login.webp",
        alt: "Login screen with email and password and a sign-up button",
        caption: "Login",
        fit: "contain",
        frame: "phone",
        width: 598,
        height: 1300,
        blurDataURL:
          "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAQCdASoJABAAA4BaJZgCdAEO91TYMAD+BhCqpTsuAyVPaSB7NBrDSIy9UnztzzicP02ar+JxE/6xo4QXngKbvErOEQgQHL8iwosGAAA=",
      },
    ],
  },
  {
    slug: "getholic",
    title: "GetHolic",
    tagline: "Event tickets with QR access, on mobile and web.",
    sector: "Event ticketing",
    period: "2019 — 2020",
    role: "Fullstack Developer",
    company: "Red Eye Group",
    platforms: ["Mobile", "Web", "Backend"],
    stack: ["React Native", "React", "Express.js"],
    summary:
      "An event ticket purchasing experience across mobile and web, including QR codes for event access and ticket handling.",
    description: [
      "At Red Eye Group I built the ticket purchasing experience for Eventholic / GetHolic across mobile and web.",
      "Working on both frontend and backend, I connected the app screens to the APIs behind them and implemented QR-code functionality for event access.",
    ],
    highlights: [
      "End-to-end ticket purchase flow on mobile and web",
      "QR codes for event access and ticket handling",
      "Frontend and backend work with Express.js",
      "One home that links event tickets (Tixholic) with the Storeholic shop, Foodholic, and Mofoto",
      "Event search by category, with nearby and free tabs",
      "Storeholic shopping: discounts, categories, product detail, cart, checkout, and order tracking",
    ],
    images: [
      {
        src: "/projects/getholic/home.webp",
        alt: "Eventholic home with event search, a banner, shortcuts to Tixholic, Storeholic, Foodholic, and Mofoto, and popular events",
        caption: "Home",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoJABAAA4BaJYwCdH8AGBv5ZsDwAP7wG02X2A8L6bYI63AW5NnfJDSSOZkxzCZJWzLmEQIF5E9YReeWBl8mgAAA",
      },
      {
        src: "/projects/getholic/event-search.webp",
        alt: "Event search with categories and tabs for all, nearby, and free events, showing an event card with price and date",
        caption: "Event search",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACQAQCdASoJABAAA4BaJZwAAudWAAAA/vIWv3IgxYBQDPEfWuCzSv13o+nALgAA",
      },
      {
        src: "/projects/getholic/store-home.webp",
        alt: "Storeholic shop home with a promo banner, discounted products, and new products",
        caption: "Storeholic shop",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoJABAAA4BaJbACdEf/gehNkMoaAAD6n/sJdf7+JlItsN7iDzku/Pv/Ftj6Y72XOaQUz6L8WnLJNCgPXKicADaEWqxEP1HMo//k7tXVbKUdGMOt9/d97zBXU/oIgcz6X9AAAA==",
      },
      {
        src: "/projects/getholic/store-categories.webp",
        alt: "Product categories and a grid of all products with prices and wishlist hearts",
        caption: "Categories",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoJABAAA4BaJQBOgCHXS/1C4AD+63XczhDxS1h8bMtFsMtRRXza63RzdCy6aaQ6yIVHlX4vfdGXP8cuIbPKAAAA",
      },
      {
        src: "/projects/getholic/product-detail.webp",
        alt: "Product detail with photos, rating, discounted price, stock, and buy, cart, and chat actions",
        caption: "Product detail",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoJABAAA4BaJaACdH8AFcmypqAA/uHzlyNgd9MUo/ZktBt2DSirw6bel5YWizGTYsa6W5vgLQEWk2d/gdCPtdDvKGtvW/y/Koqvpz+HgKTKA4AA",
      },
      {
        src: "/projects/getholic/cart.webp",
        alt: "Shopping cart with quantity controls, a note for the store, and the total before checkout",
        caption: "Cart",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAAAQAgCdASoJABAAA4BaJZACdH8AGBwXYqgAAP7nr9ieqJTomHARFRkFL23G84srnE+xp3X/lnYCLgAA",
      },
      {
        src: "/projects/getholic/order-tracking.webp",
        alt: "Transaction tracker from awaiting payment to processing, shipping, and delivered",
        caption: "Order tracking",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoJABAAA4BaJZwAAudjdLUVAAD+8BuvRpdJYZNWHLMO5Sm6FskDrAAA",
      },
      {
        src: "/projects/getholic/splash.webp",
        alt: "Eventholic splash screen with the ticket-shaped logo",
        caption: "Splash",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoJABAAA4BaJaACdAEQE525gAD+2ORmi/kXlzebbvFyo2a1B1XGEN2G6mOI0rdmkq+AAA==",
      },
    ],
  },
  {
    slug: "lifetoon",
    title: "Lifetoon",
    tagline: "Read online comics — or publish your own.",
    sector: "Digital comics",
    // TODO: add period and role.
    platforms: ["Mobile", "Backend"],
    stack: ["React Native", "Express.js"],
    summary:
      "A mobile application for reading online comics that also lets users contribute their own content as creators.",
    description: [
      "Lifetoon is a mobile app for reading online comics, with a creator side that lets readers publish their own work.",
    ],
    highlights: [
      "Comic reader experience, from featured banners to chapter-by-chapter reading",
      "Favorites so readers can keep the comics they follow in one place",
      "Creator flow for publishing content: add comics, add episodes, edit, or delete",
      "Account login and sign-up",
    ],
    images: [
      {
        src: "/projects/lifetoon/home.webp",
        alt: "Lifetoon home with a featured comic banner, favorites, and all comics",
        caption: "Home",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAQCdASoJABAAA4BaJYgAAucNBj8UAADMo8a2TPb1vFQwKwHVie0768YBCxdc9seaXYjYRHi8p0Ep21i7ElkiUM+/9nJeXszKZIJfn7AodxQdifiphSAA",
      },
      {
        src: "/projects/lifetoon/comic-detail.webp",
        alt: "Comic detail page with genre, title, and a list of chapters",
        caption: "Comic & chapters",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoJABAAA4BaJbACdAEPENla5gqgAP1T2tWxG5LwtT7Z5qYKlyIe+7PRTdO8nVHBOLpbRC57YCdsAHXojyd1QCrfdGw4oP4NpYAAAA==",
      },
      {
        src: "/projects/lifetoon/chapter-reader.webp",
        alt: "Chapter reader showing comic pages in a vertical scroll",
        caption: "Reader",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAwAgCdASoJABAAA4BaJaACdEf/gfLuUZh1CADN898QcymMUl0AOM7g0ra8lFYMoucjfXI9895MJaouoUX3TARlMuiwt9gbC+IXRTL2dZxmN5GAJLD6HoD1upjxZINw5AMBi/AA",
      },
      {
        src: "/projects/lifetoon/favorites.webp",
        alt: "Favorites grid with genre labels and star toggles",
        caption: "Favorites",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoJABAAA4BaJYgAAudB3AyAAPR3nP+7O/xccjLGK/gazNxHH3CDmQJ7/xToBwsdgodxMAAA",
      },
      {
        src: "/projects/lifetoon/profile.webp",
        alt: "Profile menu with creations, about, feedback, and log out",
        caption: "Profile",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoJABAAA4BaJYgAAudYwlYAAPyP/YvDDSDg5Vg6ov9+wKHcUHYrQDhOuAA=",
      },
      {
        src: "/projects/lifetoon/my-creations.webp",
        alt: "My Lifetoon list of the user's own comics with an add button",
        caption: "My creations",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAQCdASoJABAAA4BaJZAAAueBgjAAAM3z0XGYonIjbeB+OoYjJL7DTUSdgCblYymQy91EmdzX2/4p0A4WOwUO4nfNbQAA",
      },
      {
        src: "/projects/lifetoon/edit-comic.webp",
        alt: "Edit screen to rename a comic, add episodes, or delete it",
        caption: "Creator tools",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoJABAAA4BaJZAAu/8D0Q+uVbAAAP39P6tcCwvushJ5aHNROIZcqyGMA+ASTvLJ2bOl2Sl3rxCHMz+wKHdOWj05ZIRO4AYEGAA=",
      },
      {
        src: "/projects/lifetoon/login.webp",
        alt: "Login screen with email and password and a sign-up link",
        caption: "Login",
        fit: "contain",
        frame: "phone",
        blurDataURL:
          "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACwAQCdASoJABAAA4BaJZQAAudIPCmgAP7yPk+IvaDy5TdER7PPQBDbEFfsywuE9NT6igAA",
      },
    ],
  },
  {
    slug: "ppdb",
    title: "PPDB",
    tagline: "Student admissions with automated ranking.",
    sector: "Education · Admissions",
    // TODO: add period and role.
    platforms: ["Web", "Backend"],
    stack: ["PHP", "CodeIgniter", "MySQL"],
    summary:
      "A student admission system for SMA Negeri 12 Pekanbaru that ranks applicants automatically based on academic performance.",
    description: [
      "PPDB (Penerimaan Peserta Didik Baru) handles student admissions for SMA Negeri 12 Pekanbaru, ranking applicants automatically by academic performance.",
    ],
    highlights: [
      "Automated applicant ranking",
      "Student registration and login with NISN, then grade input from the diploma",
      "Admin dashboard with applicants, quota, and website visitors at a glance",
      "Master data, registration period and quota settings, re-registration, and class reports",
    ],
    images: [
      {
        src: "/projects/ppdb/registration-login.webp",
        alt: "Public PPDB page where students log in with their NISN, next to step-by-step instructions",
        caption: "Student login",
        frame: "browser",
        width: 1352,
        height: 616,
        blurDataURL:
          "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAgCdASoQAAcAA4BaJZgCdAEOmf7AP2gAAP6yP3l4TvgG+5g9mzjoJWkALrIBfC77eHcUF9c2OFiLAAA=",
      },
      {
        src: "/projects/ppdb/admin-dashboard.webp",
        alt: "Admin dashboard showing total applicants, quota, website visitors, and the date",
        caption: "Admin dashboard",
        frame: "browser",
        width: 1352,
        height: 616,
        blurDataURL:
          "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAACwAQCdASoQAAcAA4BaJQBOgB4ZhUcAAP3GRlNwPtebKnaBEKNvGt9BSu66GZUnWmu/zl+6CdEmnUkEoxmR6VCG2RFvinl8AAA=",
      },
      {
        src: "/projects/ppdb/school-data.webp",
        alt: "Master data table of schools with district, name, address, and edit and delete actions",
        caption: "School master data",
        frame: "browser",
        width: 1352,
        height: 616,
        blurDataURL:
          "data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACwAQCdASoQAAcAA4BaJZwAAudGI8SAAPa/ssYLTNAbdavciGCbJ0gAAAA=",
      },
      {
        src: "/projects/ppdb/registration-settings.webp",
        alt: "School profile settings for the registration period and the student quota",
        caption: "Registration settings",
        frame: "browser",
        width: 1352,
        height: 616,
        blurDataURL:
          "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAACQAQCdASoQAAcAA4BaJZwAAudFw0AA9r+yxgtM9JQOuFqg8DpAAA==",
      },
    ],
  },
  {
    slug: "hospital-referral-system",
    title: "Hospital Referral System",
    tagline: "Referral workflows for Riau's public health sector.",
    sector: "Public sector · Healthcare",
    period: "2016 — 2017",
    role: "Software Engineer (Project)",
    company: "Riau Provincial Health Office",
    platforms: ["Web"],
    stack: ["CodeIgniter", "PHP"],
    summary:
      "A team project with the Riau Provincial Health Office: survey data collection and development support for a hospital referral workflow.",
    description: [
      "My first stop. With the Riau Provincial Health Office I took part in survey data collection and supported development of a hospital referral system built with CodeIgniter.",
    ],
    highlights: [
      "Survey data collection",
      "Development support for a public-sector healthcare workflow",
    ],
    images: [
      {
        src: "/projects/hospital-referral-system/01.svg",
        alt: "Hospital referral system",
        caption: "Referral workflow",
      },
    ],
  },
];

/** Cover image: the project's first image, or the first image of its first app. */
export function getCover(project: Project) {
  return project.images[0] ?? project.apps?.[0]?.images[0];
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
