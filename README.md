# Wevnine Store

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

</div>

<br />

**Wevnine Store** is a modern, full-stack e-commerce application built with the latest web technologies. It features a sleek, responsive design, comprehensive user authentication, robust product management, and a seamless shopping experience using the MERN stack with Next.js 16.

## 🚀 Features

- **🛍️ E-commerce Functionality**: Browse products, view details, add to cart, and checkout.
- **🔐 Authentication**: Secure user registration and login using JWT and Bcrypt.
- **🎨 Modern UI/UX**: Responsive design with Dark Mode support, powered by Tailwind CSS 4 and Radix UI.
- **✨ Animations**: Smooth transitions and effects using Framer Motion and GSAP.
- **📦 Product Management**: Categories, Featured Products, Best Sellers, and New Arrivals.
- **🛒 Shopping Cart**: State-managed cart system.
- **👨‍💼 Admin Dashboard**: Manage users, products, and orders (Admin features).
- **📄 Server-Side Rendering**: Optimized performance and SEO with Next.js App Router.

## 🛠️ Technology Stack

- **Frontend**:

  - [Next.js 16](https://nextjs.org/) (App Router)
  - [React 19](https://react.dev/)
  - [Tailwind CSS 4](https://tailwindcss.com/)
  - [Framer Motion](https://www.framer.com/motion/)
  - [Radix UI](https://www.radix-ui.com/)
  - [Lucide React](https://lucide.dev/) (Icons)

- **Backend**:

  - Next.js API Routes
  - [Mongoose](https://mongoosejs.com/) (ODM)
  - [Tw-Animate-CSS](https://github.com/ikepels/tw-animate-css)

- **Database**:

  - [MongoDB](https://www.mongodb.com/)

- **Tools & Utilities**:
  - TypeScript
  - Zod (Validation)
  - ESLint
  - Lenis (Smooth Scrolling)

## 🏎️ Getting Started

Follow these steps to set up the project locally.

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local or Atlas)
- [Bun](https://bun.sh/) (Optional, but recommended as lockfile is `bun.lock`) or npm/yarn/pnpm.

### Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd wevnine
    ```

2.  **Install dependencies**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  **Environment Setup**
    Create a `.env.local` file in the root directory and add the following variables (reference `env-example`):

    ```env
    MONGODB_URI=mongodb://localhost:27017/wevnine_ecommerce
    JWT_SECRET=your_super_secret_jwt_key
    NEXTAUTH_SECRET=your_nextauth_secret_key
    ```

4.  **Run the development server**

    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    # or
    bun dev
    ```

5.  **Open the application**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```bash
wevnine/
├── app/                # Next.js App Router pages and API routes
├── components/         # Reusable UI components
├── lib/                # Utility functions, database connection, models
├── public/             # Static assets
├── scripts/            # Helper scripts
├── .env.local          # Environment variables
├── next.config.ts      # Next.js configuration
├── tailwind.config.ts  # Tailwind configuration (if external)
└── package.json        # Dependencies and scripts
```

## 📜 License

This project is licensed under the MIT License.
