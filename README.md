# Wevnine Store

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

</div>

<br />

**Wevnine Store** is a modern, full-stack e-commerce application designed to provide a seamless shopping experience. Built with the **MERN** stack and **Next.js 16**, it combines performance, aesthetics, and functionality into a cohesive platform.

---

## 📑 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Scripts](#-scripts)
- [API Overview](#-api-overview)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Features

- **🛍️ E-commerce Functionality**: Full product catalog, details page, cart management, and checkout process.
- **🔐 Robust Authentication**: Secure signup and login using **JWT** and **Bcrypt**.
- **🎨 Premium UI/UX**:
  - Responsive design for all devices.
  - Dark Mode support.
  - Smooth animations with **Framer Motion** and **GSAP**.
  - Modern components powered by **Radix UI**.
- **📦 Product Management**: Categories, Featured Products, Best Sellers, and New Arrivals sections.
- **👨‍💼 Admin Dashboard**: complete control over users, products, categories, and orders.
- **⚡ Performance**: Server-Side Rendering (SSR) and Static Site Generation (SSG) for SEO and speed.

## 🛠️ Technology Stack

| Category       | Technology                                                                                                                  |
| :------------- | :-------------------------------------------------------------------------------------------------------------------------- |
| **Frontend**   | [Next.js 16](https://nextjs.org/), [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/)               |
| **UI Library** | [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/), [Framer Motion](https://www.framer.com/motion/) |
| **Backend**    | Next.js API Routes, [Mongoose](https://mongoosejs.com/), [Tw-Animate-CSS](https://github.com/ikepels/tw-animate-css)        |
| **Database**   | [MongoDB](https://www.mongodb.com/) (Atlas or Local)                                                                        |
| **Validation** | [Zod](https://zod.dev/)                                                                                                     |
| **Tooling**    | [TypeScript](https://www.typescriptlang.org/), [ESLint](https://eslint.org/), [Bun](https://bun.sh/)                        |

## 📸 Screenshots

> [!NOTE] > _Add your screenshots here as you develop. These are placeholders._

|                      Home Page (Light)                      |                         Home Page (Dark)                          |
| :---------------------------------------------------------: | :---------------------------------------------------------------: |
| ![Home Light](https://placehold.co/600x400?text=Home+Light) | ![Home Dark](https://placehold.co/600x400/222/FFF?text=Home+Dark) |

|                       Product Detail                       |                       Admin Dashboard                       |
| :--------------------------------------------------------: | :---------------------------------------------------------: |
| ![Product](https://placehold.co/600x400?text=Product+Page) | ![Admin](https://placehold.co/600x400?text=Admin+Dashboard) |

## 🏎️ Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS)
- [MongoDB](https://www.mongodb.com/try/download/community)

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/Para-world/Toyverse.git
    cd wevnine
    ```

2.  **Install dependencies**

    ```bash
    npm install
    # or
    bun install
    ```

3.  **Run the application**
    ```bash
    npm run dev
    ```
    Visit `http://localhost:3000`.

## 🔑 Environment Variables

Create a `.env.local` file in the root of your project and populate it with the following keys:

| Variable          | Description                   | Example                             |
| :---------------- | :---------------------------- | :---------------------------------- |
| `MONGODB_URI`     | Connection string for MongoDB | `mongodb://localhost:27017/wevnine` |
| `JWT_SECRET`      | Secret key for signing JWTs   | `your_super_secret_jwt_key`         |
| `NEXTAUTH_SECRET` | Secret for NextAuth (if used) | `another_secret_key`                |

## 📜 Scripts

| Command         | Description                                    |
| :-------------- | :--------------------------------------------- |
| `npm run dev`   | Starts the development server.                 |
| `npm run build` | Builds the application for production.         |
| `npm run start` | Runs the built application in production mode. |
| `npm run lint`  | Runs ESLint to catch code errors.              |

## 🔌 API Overview

The application exposes the following RESTful API endpoints:

- **/api/auth**: Authentication (Login, Register, Logout).
- **/api/products**: CRUD operations for products.
- **/api/orders**: Order processing and management.
- **/api/users**: User profile management.
- **/api/admin**: Administrative routes for dashboard stats.

## 📂 Project Structure

```bash
wevnine/
├── app/                # App Router (Pages & API)
│   ├── api/            # Backend API endpoints
│   ├── admin/          # Admin dashboard pages
│   ├── (auth)/         # Authentication pages
│   └── page.tsx        # Landing page
├── components/         # Reusable UI components
├── lib/                # Utilities, DB models, helpers
├── public/             # Static assets (images, fonts)
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/YourFeature`).
3.  Commit your changes (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/YourFeature`).
5.  Open a Pull Request.

## 📜 License

This project is licensed under the [MIT License](LICENSE).
