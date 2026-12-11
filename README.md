# Yash Digital

Agency website and private admin workspace built with Next.js, MongoDB, and ImageKit.

## Configure environment

Keep credentials in the ignored `.env` file at the project root:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Never commit `.env` or expose these values to client-side code.

Production first-admin registration requires `ADMIN_SETUP_SECRET`. Generate a unique random value of at least 32 characters, add it to the server environment, and securely share it with the admin for the first setup screen. Remove it from the deployment environment after the admin account is created; registration is then permanently closed.

## Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and visit `/admin` for one-time admin setup. In development, the first admin must use a password with at least 12 characters. In production, also configure and enter `ADMIN_SETUP_SECRET`. After setup, registration is disabled and the same page becomes the login entry.

The dashboard manages leads, services, blog posts, reviews, clients, portfolio projects, FAQs, and site-content records with labeled form fields. Public inquiries are saved to MongoDB. Services and blog posts are rendered from database content. To change an image, choose **Replace image**, select the new file, and save the record.

Admin sign-in and first-time setup are limited to five attempts per address every 15 minutes. After creating the admin account, remove the one-time setup code from the server environment.

## Checks

```bash
npm run lint
npm run build
```
