# Enhanced Product Catalog

A React.js product management application built with Vite, Tailwind CSS, and json-server. Features full CRUD operations, real-time search, category filtering, multi-column sorting, pagination, form validation, toast notifications, and a responsive light-green design.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| json-server | Mock REST API |
| concurrently | Run API + dev server together |

---

## Folder Structure

```
product-catalog/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Modal.jsx          # Reusable modal overlay
│   │   ├── ProductForm.jsx    # Add/Edit form with validation
│   │   ├── ProductTable.jsx   # Table with sort, pagination, delete confirm
│   │   ├── StatCard.jsx       # Summary metric card
│   │   └── Toast.jsx          # Toast notification system
│   ├── hooks/
│   │   └── useToasts.js       # Toast queue logic
│   ├── utils/
│   │   └── formatCurrency.js  # RWF formatter + premium threshold
│   ├── App.jsx                # Root component — state, API calls, layout
│   ├── index.css              # Tailwind directives + custom animations
│   └── main.jsx               # React DOM entry point
├── db.json                    # json-server database (12 seed products)
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Setup & Running

### 1. Install dependencies

```bash
npm install
```

### 2. Run both servers simultaneously (recommended)

```bash
npm start
```

This runs **json-server** on `http://localhost:3001` and the **Vite dev server** on `http://localhost:5173` at the same time.

### 3. Or run them separately

In one terminal:
```bash
npm run server
```

In another terminal:
```bash
npm run dev
```

### 4. Open the app

Visit [http://localhost:5173](http://localhost:5173)

---

## Features

### Product Management
- Display products in a table (ID, Title, Category, Price, Actions)
- Add new products via modal form
- Edit existing products
- Delete products with a confirmation dialog

### Search
- Live search by product title — results update as you type
- Clear button to reset search instantly

### Filter by Category
- Dropdown filter for all categories
- "All" option resets the filter
- Active filter chips show what's applied

### Sorting
- Click any column header to sort: ID, Title, Price
- Toggle ascending/descending with each click
- Active sort column is visually highlighted in green

### Form Validation
- Title: required, cannot be empty
- Category: must be selected from the list
- Price: must be a positive number
- Inline error messages appear below each field

### Statistics Bar
- Total products
- Average price (RWF)
- Premium product count (above RWF 50,000)
- Filtered results count (updates with search/filter)

### UI/UX
- Premium products (price > RWF 50,000) highlighted with amber background
- Fully responsive — works on mobile, tablet, and desktop
- Light green color theme throughout
- Loading spinner on initial data fetch
- Error banner with retry option if json-server is unreachable

### Pagination
- 8 products per page
- Smart ellipsis for large page counts
- Shows current range (e.g. "Showing 1–8 of 12")

### Toast Notifications
- Green toast on successful product addition
- Blue toast on edit
- Red toast on deletion
- Error toasts for network failures
- Auto-dismiss after 3.5 seconds, manually dismissable

---

## API Endpoints (json-server)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Fetch all products |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

---

## Building for Production

```bash
npm run build
```

Output is in the `dist/` folder. Preview the production build with:

```bash
npm run preview
```
