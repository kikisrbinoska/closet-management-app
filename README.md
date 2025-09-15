# Outfit App

## Overview
Outfit App is a digital wardrobe and outfit planning application inspired by Audrey Hepburn's elegance. The app allows users to manage their clothing, explore fashion trends, and create outfits effortlessly with a drag-and-drop interface, all while maintaining a minimalistic and stylish experience.

---

## Features

### 1. Closet
Closet is a digital wardrobe where users can organize and view all their clothing items in one place.

- **Image Upload & Processing:** Users can upload images from their device, crop or rotate them using CropperJS, and assign them to a specific category. Images are stored in Supabase Storage, and metadata (category, name, color, type) is saved in the database.
- **Categorization:** Items are categorized by type such as dresses, pants, jackets, and accessories for easy search and filtering.
- **Display:** Realistic visual experience via carousel or wardrobe animations. Users can rotate or zoom images for detailed viewing.
- **Search & Filtering:** Filter by name, color, category, or type of clothing.
- **Workflow Example:** A user clicks “Add Item,” creates the category “Dresses,” crops the image, and saves it. The image is then available for use in Planner or Trends.

---

### 2. Planner
Planner is an interactive board for creating and managing outfits.

- **Drag-and-Drop:** Clothing items from the Closet can be dragged and positioned on the canvas with support for rotation and resizing.
- **Layout Saving:** Outfit configurations are stored in Supabase Database and can be reused.
- **Naming Outfits:** Users can assign names to outfits for various occasions like work, dinner, or weekend.
- **Calendar Functionality:** Users can select a date and assign a specific outfit to it. The calendar displays weekly and monthly views of all planned outfits.
- **Automatic Linking:** Outfits can be created from Closet items or from trends saved in the Trends section.
- **Example Usage:** Plan Monday's outfit – beige blazer and black skirt, Wednesday – black dress with gold accessories. The calendar allows an easy overview of the entire week.

---

### 3. Trends
The Trends tab provides fashion ideas and inspiration, similar to Pinterest.

- **Masonry Grid:** Infinite scroll with masonry layout, images fetched from Unsplash API.
- **Saving:** Users can save images directly to their Closet and use them to create outfits.
- **Interactivity:** Hover effects, previews, and drag-to-closet functionality allow intuitive management of fashion ideas.
- **Example Usage:** A user sees a soft pink dress trend, saves it, and creates an outfit with similar items from their Closet.

---

### 4. Design & Theme
Outfit App's design is inspired by Audrey Hepburn, focusing on elegance and minimalism.

- **Color Palette:** Black & White for contrast and classic look, Beige & Soft Pink for warmth and femininity, Gold accents for luxury.
- **Landing Page:** Illustration or placeholder image of Audrey Hepburn in front of a Cartier store to create instant fashion inspiration.
- **Responsive Design:** Built with TailwindCSS, the interface adapts from desktop to mobile seamlessly.
- **Visual Enhancements:** Hover effects, drag-and-drop animations, and carousel transitions enhance user experience. Colors are chosen for visual harmony and consistent style throughout the app.

---

## Tech Stack

- **Frontend:** React, TypeScript, TailwindCSS, Framer Motion, Dnd-kit
- **Backend & Database:** Supabase (Storage & Postgres)
- **APIs:** Unsplash API for fashion trend images
- **Libraries & Tools:** CropperJS, React Calendar

---

## User Workflow Examples

1. **Adding Items to Closet**
   - Upload image, crop, rotate, and assign to category.
   - Image saved in Closet and available for Planner or Trends.

2. **Creating Outfits**
   - Drag items from Closet onto Planner canvas.
   - Name the outfit and save for future use.

3. **Assigning Outfits to Calendar**
   - Select a date and assign saved outfit.
   - View outfits per week or month.

4. **Exploring Trends**
   - Browse Pinterest-like masonry grid of fashion trends.
   - Save trends to Closet or use them to create new outfits.

---

## Screenshots
*(Add screenshots of Closet, Planner, Trends, and Calendar sections here)*

---

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
```
2. Install dependencies
   npm install
3. Start the development server:
   npm run dev
4. Configure Supabase:
Set up environment variables for Supabase URL and API key.
Ensure storage buckets and database tables are ready.

## Contributing
Fork the repository.
Create a new branch: git checkout -b feature/your-feature.
Commit your changes: git commit -m "Add your feature".
Push to the branch: git push origin feature/your-feature.
Open a Pull Request.
   
