# ROOH Restaurant Website

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- **7-page restaurant website** for ROOH at VIBE Hotel Orchard, Singapore
- **Home page**: Full-screen hero with ROOH name, tagline "Soulful Dining", dual CTAs (Reserve a Table, Explore Menu); intro section; highlights grid (Breakfast, Indo-Chinese, International, Events); testimonials/Why ROOH section; footer with contact info and social links
- **About Us page**: Brand story, philosophy, location context, Soulful Dining concept, values (fresh ingredients, bold flavours, warmth, hospitality), ambiance description and audience (hotel guests, families, professionals, food lovers)
- **Menus page**: Tabbed display with 4 categories — Breakfast & Morning Bites, Indo-Chinese Specialties, International Favourites, Set Menus; each item has name, description, price; admin panel for full CRUD on items and categories
- **Reservations page**: Form (Name, Email, Phone, Date, Time, Guests, Special Requests); confirmation on submission; restaurant hours and location info
- **Events page**: 4 event types (Hi-Tea, Cocktail Canapés, Private Event Buffets, Packed Bentos); event enquiry form; admin panel for CRUD on event offerings
- **Gallery page**: Image grid with lightbox on click; admin panel to upload, caption, and remove images via blob-storage
- **Contact page**: Contact form (Name, Email, Subject, Message); address VIBE Hotel Orchard Singapore; Google Maps embed placeholder; phone/email; opening hours
- **Sticky navbar** with links to all 7 pages and a prominent "Book a Table" button
- **Admin/management panels** (behind authorization) for Menus, Events, and Gallery
- **Backend storage** for: reservations, event enquiries, contact form submissions, menu items (with categories), gallery items, event offerings

### Modify
- None (new project)

### Remove
- None (new project)

## Implementation Plan

1. **Components**: Select `authorization` and `blob-storage`
2. **Backend (Motoko)**:
   - Reservation records: id, name, email, phone, date, time, guests, specialRequests, timestamp
   - Event enquiry records: id, name, email, phone, eventType, date, guestCount, message, timestamp
   - Contact message records: id, name, email, subject, message, timestamp
   - Menu items: id, category, name, description, price, isAvailable
   - Event offerings: id, title, description, imageUrl, features
   - Gallery items: id, imageUrl, caption, category, blobId
   - CRUD operations for all manageable entities
   - Public read, authorized write for admin operations
3. **Frontend**:
   - React Router for 7 pages + admin routes
   - Sticky dark navbar with gold ROOH wordmark and Book a Table button
   - Home: hero with Unsplash food/restaurant background, highlights cards, testimonials
   - About: story sections, values, ambiance
   - Menus: tabbed category navigation, item cards, admin CRUD panel
   - Reservations: form with validation and success state
   - Events: offering cards, enquiry form, admin panel
   - Gallery: masonry/grid layout, lightbox modal, blob-storage upload in admin
   - Contact: form, map placeholder, info display
   - Footer on all pages
   - Color system: gold #C9A84C, deep green #2D6A4F, near-black #111315
   - Serif display font for headings, sans-serif for body
   - Responsive across mobile/tablet/desktop
