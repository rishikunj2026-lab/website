# Rishikunj — Vercel & MongoDB Atlas Deployment Guide

This guide walks through deploying the Rishikunj Next.js application to **Vercel** with **MongoDB Atlas** (free tier compatible).

---

## 1. MongoDB Atlas Setup (Free M0 Cluster)
1. Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a new **Project** (e.g., `Rishikunj`).
2. Click **Build a Database** and choose the **M0 Free** shared cluster. Select a nearby region (e.g., `Mumbai ap-south-1`).

## 2. Database User Creation
1. In the left sidebar, go to **Security → Database Access**.
2. Click **Add New Database User**.
3. Choose **Password** authentication, enter a username (e.g., `rishikunj_app`) and a strong generated password.
4. Set **Built-in Role** to **Read and write to any database** (or scope to the `rishikunj` database).
5. Save the credentials securely.

## 3. Network Access Configuration
1. Go to **Security → Network Access**.
2. Click **Add IP Address**.
3. For Vercel serverless functions (which use dynamic IPs), select **Allow Access from Anywhere (`0.0.0.0/0`)** and confirm.
4. Return to **Database → Connect → Drivers**, copy the connection string, and replace `<username>`, `<password>`, and the database name (`rishikunj`).

## 4. Vercel Project Import
1. Push this repository to GitHub, GitLab, or Bitbucket (ensure `.env` / `.env.local` are **never** committed).
2. Log in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your repository. Vercel will automatically detect **Next.js**.

## 5. Environment Variables
In the Vercel project **Settings → Environment Variables**, add:

| Variable | Value / Description |
| :--- | :--- |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | A random 32+ character string (e.g., `openssl rand -hex 32`) |
| `ADMIN_SETUP_SECRET` | A strong one-time secret for `/admin/setup` |
| `NEXT_PUBLIC_SITE_URL` | Your production URL (e.g., `https://rishikunj.org.in`) |
| `NEXT_PUBLIC_DEFAULT_LANG` | `en` or `hi` |

## 6. Production Deployment & Initial Admin Setup
1. Click **Deploy** in Vercel.
2. Once deployed, visit `https://your-domain.vercel.app/admin/setup`.
3. Enter your Admin Name, Email, Password, and the `ADMIN_SETUP_SECRET` you configured.
4. After creating the first admin account, `/admin/setup` is permanently disabled for additional registrations. Sign in at `/admin/login`.
5. For gallery & activity photos, upload images to a free [Cloudinary](https://cloudinary.com/) account and paste the `https://res.cloudinary.com/...` URL in the Admin Panel.

## 7. Custom Domain Configuration
1. In Vercel, go to **Settings → Domains** and add your custom domain.
2. Update your DNS records (A / CNAME) at your domain registrar as instructed by Vercel.
3. Update `NEXT_PUBLIC_SITE_URL` to match your custom domain and redeploy so `sitemap.xml`, `robots.txt`, and Open Graph tags point to the live domain.
