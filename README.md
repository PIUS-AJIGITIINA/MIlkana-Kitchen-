# FlameGrill Fast Food Website

A premium, high-converting fast food ordering platform built with React, Express, and Tailwind CSS.

## Features

- **Appetizing Design**: Bold red and warm orange palette with smooth animations.
- **Full Menu**: Categorized menu with live search and real-time stock status.
- **Smart Cart**: Persistent cart with quantity management and delivery fee calculation.
- **WhatsApp Checkout**: Seamless order submission that opens WhatsApp with a pre-filled professional message.
- **Admin Panel**: Manage menu items, categories, deals, and business settings without coding.
- **Dark Mode**: Fully themed dark mode that respects system preferences.
- **Responsive**: Mobile-first UX for the best experience on any device.

## Setup & Customization

1. **Admin Login**:
   - Default Username: `admin`
   - Default Password: `password123`
   - You can change these in the `data/settings.json` file or via the Admin Panel.

2. **Business Info**:
   - Update your phone number, WhatsApp, and address in the Admin Panel settings tab.
   - The WhatsApp number should include the country code (e.g., `+233...`).

3. **Menu Management**:
   - Add, edit, or delete items directly from the Admin Dashboard.
   - Images can be provided as URLs.

## Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, Framer Motion, Lucide Icons.
- **Backend**: Node.js with Express.
- **Data**: JSON-based persistence for easy portability.

## Deployment

This app is ready for deployment to Cloud Run or any Node.js environment.
For static-only hosting (like GitHub Pages), you would need to adapt the data fetching to use static JSON files and handle state client-side only.
