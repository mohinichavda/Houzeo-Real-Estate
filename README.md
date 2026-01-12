# Houzeo Real Estate Search - Frontend Assignment

A high-performance, responsive real estate search application built with **Vue.js 3**, **Tailwind CSS**, and **Leaflet.js**. This project mimics the functionality and design of a modern real estate platform, specifically following the Houzeo design requirements.

## 🚀 Features

- **Interactive Map**: Integrated with Leaflet.js to show property locations with custom markers and popups.
- **Real-time Filtering**: Instantly filter properties by status (For Sale/Sold) and maximum price.
- **Dynamic Sorting**: Sort listings by "New Listing" (days on market) or price (High/Low).
- **Image Slider**: Custom image slider within each property card featuring smooth transitions, navigation arrows, and pagination dots.
- **Responsive Design**: 
  - **Desktop**: Split-view layout with the map on the left and scrollable listings on the right.
  - **Mobile (iPhone 14 Pro Max)**: Listings stack vertically for optimal readability, with the map accessible via a toggle.
- **Premium UI/UX**:
  - Pulse animation on the favorite (heart) icon.
  - Smooth border transitions on all filter inputs.
  - Box-shadow transitions on property card hover.
  - Lazy loading for images.

## 🛠️ Tech Stack

- **Framework**: [Vue.js 3](https://vuejs.org/) (using Composition API)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Maps**: [Leaflet.js](https://leafletjs.com/)
- **Icons**: [Lucide Icons](https://lucide.dev/)
- **Build System**: Native Browser ES Modules (ESM)

## 📥 Setup & Installation

Follow these steps to run the project locally:

1. **Clone the Repository**:
   ```bash
   git clone [repository-url]
   cd [project-folder]
   ```

2. **Serve the Application**:
   Since this project uses native ES modules and an `importmap`, it must be served via a local web server to handle module resolution correctly.

   **Option A: Using Node.js (Quickest)**
   ```bash
   # Run this in the project root
   npx serve .
   ```
   After running this, open your browser at `http://localhost:3000`.

   **Option B: VS Code Live Server**
   - Install the "Live Server" extension in VS Code.
   - Right-click `index.html` and select "Open with Live Server".

## 📂 Code Explanation

The project is organized into modular components for maintainability:

### Core Files
- **`index.html`**: The main entry point. Sets up the environment, including Tailwind, Google Fonts, Leaflet CSS, and the ESM `importmap`.
- **`index.tsx`**: Bootstraps and mounts the Vue 3 application.
- **`App.tsx`**: The main application controller. It manages the central state (filters, sort order) and uses a `computed` property (`filteredAndSortedProperties`) to handle real-time UI updates efficiently.
- **`constants.tsx`**: Houses the mock property data.

### Components (`/components`)
- **`Header.tsx`**: The top navigation bar, built with Vue's `h` function for lightweight rendering.
- **`FilterBar.tsx`**: Contains the interactive filter inputs. It emits updates to the parent `App.tsx` state whenever a user changes a selection.
- **`MapSection.tsx`**: Integrates Leaflet with Vue. It watches the `properties` prop and updates markers dynamically when filters are applied.
- **`PropertyCard.tsx`**: The most complex component. It manages its own internal state for the image slider and uses CSS animations for the "pulse" and "box-shadow" effects.

## 📝 Implementation Details

- **State Reactivity**: Used Vue's `ref` and `computed` to ensure that any change in filters (Status/Price) or sorting immediately reflects in both the Map and the Property List.
- **Map Visibility**: The map is given prominent visibility on the left side (60% width on large screens) to match the professional real estate "Map Search" pattern.
- **Performance**: Utilized native browser `loading="lazy"` on property images and efficient Vue rendering to ensure fast load times and smooth scrolling.

---
Developed for the Houzeo HTML Developer Assignment.
