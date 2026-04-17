# VSS Car Care - React Website

A modern React website for VSS Car Care - Accident Car Repair, Denting, Painting & Insurance Claims.

## Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool
- **Styled Components** - CSS-in-JS Styling
- **React Router DOM** - Routing
- **React GA4** - Google Analytics
- **React Intersection Observer** - Scroll Animations

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Button/         # Button component with variants
│   ├── Container/      # Layout container
│   └── WhatsAppFab/    # Floating WhatsApp button
│
├── sections/           # Page sections
│   ├── Navbar/         # Navigation bar
│   ├── Hero/           # Hero section
│   ├── Stats/          # Statistics bar
│   ├── Services/       # Services section
│   ├── HowItWorks/     # Process section
│   ├── Gallery/        # Before/After gallery
│   ├── Reviews/        # Customer testimonials (Live Google Reviews!)
│   ├── WhyTrust/       # Trust indicators
│   ├── Contact/        # Contact section with map
│   └── Footer/         # Footer
│
├── styles/
│   ├── theme.js        # Theme configuration
│   └── GlobalStyles.js # Global CSS reset
│
├── hooks/
│   ├── useReveal.js       # Scroll reveal animation hook
│   └── useGoogleReviews.js # Fetch live Google Maps reviews
│
├── utils/
│   ├── analytics.js      # Google Analytics utilities
│   └── googlePlaces.js   # Google Places API integration
│
├── App.jsx             # Main App component
└── main.jsx            # Entry point
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Google Analytics:**
   Open `src/utils/analytics.js` and replace `G-XXXXXXXXXX` with your actual Google Analytics Measurement ID.

3. **Configure Google Places API (for live reviews):**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable "Places API" and "Places API (New)"
   - Create credentials (API Key)
   - Add the key to your `.env` file:
     ```
     VITE_GOOGLE_PLACES_API_KEY=your_api_key_here
     ```
   - Optional: Restrict the API key to your domain for security

4. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Google Analytics Events

The following events are tracked:

- **Page Views** - Automatic on route change
- **Section Views** - When sections come into view
- **Button Clicks** - All CTA buttons
- **WhatsApp Clicks** - All WhatsApp links
- **Phone Clicks** - Phone call links
- **Navigation Clicks** - Menu items
- **Service Clicks** - Service card interactions
- **Google Reviews** - Live review load success/failure

## Live Google Reviews Integration

The Reviews section dynamically fetches your actual Google Maps reviews!

### Features:
- **Live Reviews** - Fetches real reviews from your Google Maps listing
- **Rating Badge** - Shows your overall Google rating
- **Review Count** - Displays total number of reviews
- **Profile Photos** - Shows reviewer's Google profile pictures
- **Fallback** - Uses static reviews if API is unavailable
- **Loading States** - Skeleton loaders while fetching

### How it works:
1. On page load, the `useGoogleReviews` hook fetches reviews from Google Places API
2. Reviews are transformed to match the component format
3. If API fails or is not configured, fallback reviews are shown
4. A "Live" badge indicates when reviews are from the actual API

### Place ID:
The current Place ID is set to VSS Spray Painting's location. To change it:
1. Find your Place ID using [Google's Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id)
2. Update `PLACE_ID` in `src/utils/googlePlaces.js`

## Customization

### Theme
Edit `src/styles/theme.js` to customize:
- Colors
- Fonts
- Shadows
- Border radius
- Breakpoints
- Transitions

### Adding New Sections
1. Create a new folder in `src/sections/`
2. Create the component file and `index.js`
3. Import and add to `App.jsx`

### Adding New Components
1. Create a new folder in `src/components/`
2. Create the component file and `index.js`
3. Export from `src/components/index.js`

## Environment Variables (Optional)

Create a `.env` file for environment-specific config:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_WHATSAPP_NUMBER=919944308446
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 VSS Spray Painting & Tinkering Works. All rights reserved.
