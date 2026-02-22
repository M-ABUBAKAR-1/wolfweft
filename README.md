# WolfWeft.com - Retail Garments E-Commerce Website

A stunning, modern, minimal, elegant, and professional e-commerce website for WolfWeft, a retail clothing brand specializing in garments for newborns, kids, and men.

## Features

- **Modern Design**: Clean, minimal, and professional UI with dark/light mode support
- **Product Management**: Full CRUD operations for products with categories, sizes, and inventory
- **User Authentication**: Secure login/signup with role-based access (customer/admin)
- **Shopping Cart**: Add, remove, and update cart items
- **Order Management**: Place orders, track status, and manage order history
- **Admin Dashboard**: Comprehensive admin panel for managing products, orders, and customers
- **Payment Integration**: Support for COD, Easypaisa, JazzCash, and Bank Transfer
- **Responsive Design**: Mobile-first design that works on all devices
- **SEO Friendly**: Optimized for search engines

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Icons**: Lucide React

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `.env.local`:
   ```
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_secret_key
   NEXTAUTH_URL=http://localhost:3000
   ```
4. Start MongoDB locally or use a cloud service like MongoDB Atlas
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard pages
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout process
│   ├── products/          # Product detail pages
│   ├── shop/              # Product listing page
│   └── ...                # Other pages
├── components/            # Reusable components
├── lib/                   # Utility functions and database connection
└── models/                # MongoDB schemas
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

This app can be deployed to Vercel, Netlify, or any platform supporting Next.js.

## Deploying to Vercel

Recommended quick steps to get this site live on Vercel:

1. Create a Git repository for this project and push the code to GitHub, GitLab or Bitbucket.

2. In the Vercel dashboard, click **Import Project** → select your repository and choose the root project.

3. Set the Framework Preset to **Next.js** (Vercel usually detects this automatically).

4. Add the following Environment Variables in the Vercel project settings (use the Production scope):
   - `MONGODB_URI` — your MongoDB Atlas connection string (or hosted DB)
   - `NEXTAUTH_SECRET` — a long random secret for NextAuth (use a secure generator)
   - `NEXTAUTH_URL` — `https://<your-vercel-domain>` (Vercel will provide this)

5. (Optional) Copy `.env.production.example` to `.env.production` locally and fill values for reference.

6. Deploy: Vercel will run `npm install` and `npm run build` automatically. After the build finishes, open the provided URL.

Notes & troubleshooting:
- If you see database connection errors in logs, verify `MONGODB_URI` and that your Atlas IP whitelist allows Vercel (or use user/password + SRV).
- Ensure `NEXTAUTH_SECRET` is set in both Preview and Production environments if you test pull requests.
- If you need environment-specific behavior, use `process.env.NODE_ENV` or Vercel environment scopes.

If you want, I can prepare a GitHub Actions workflow or the required repo structure and help with the steps to connect the repository to Vercel.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For support or inquiries, contact us at support@wolfweft.com
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
