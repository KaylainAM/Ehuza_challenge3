# Enhanced Product Catalog Application

A production-grade React application for managing product inventories with advanced filtering, sorting, pagination, and real-time updates. Built with React 18, Vite, Tailwind CSS, and json-server.

## 🎯 Features

### Core Product Management
- ✅ **Display Products**: Clean table view with ID, Title, Category, Price, and Actions
- ✅ **Add Products**: Modal form with real-time validation
- ✅ **Edit Products**: In-place editing with form validation
- ✅ **Delete Products**: One-click deletion with confirmation via toast notifications

### Search & Filter
- 🔍 **Real-Time Search**: Search products by title as you type
- 📂 **Category Filtering**: Filter by category with "All" option to reset
- 🔄 **Dynamic Results**: UI updates instantly without page refresh

### Sorting
- 📊 **Price Sorting**: Sort Low → High and High → Low
- 🔤 **Title Sorting**: Alphabetical A → Z and Z → A
- ⚡ **Instant Updates**: Sorting applies instantly to filtered results

### Data Validation
- ✔️ **Form Validation**: No empty fields allowed
- 💰 **Price Validation**: Only positive numbers accepted
- 📋 **Category Required**: Must select a valid category
- 🎯 **Real-Time Error Display**: Validation errors shown immediately

### Statistics & Analytics
- 📈 **Total Products**: Real-time count of all products
- 💵 **Average Price**: Calculated across all products
- ⭐ **Expensive Products**: Highlighted with trending icon (above average)

### User Experience
- 🎨 **Responsive Design**: Mobile-first, works on all screen sizes
- 📱 **Mobile Optimized**: Touch-friendly buttons and controls
- 🔔 **Toast Notifications**: Success/error messages with auto-dismiss
- ⏳ **Loading Spinner**: Professional loading state during data fetch
- ❌ **Error Handling**: Graceful error messages with recovery options

### Advanced Features
- 📄 **Pagination**: Display 10 products per page with navigation
- 🎬 **Smooth Animations**: Slide-in toasts and scale-in modals
- 🌈 **Modern UI**: Refined design with Tailwind CSS utility classes
- ♿ **Accessible**: Semantic HTML and keyboard-friendly controls

## 🛠️ Tech Stack

- **Frontend**: React 18.2
- **Build Tool**: Vite 4.3
- **Styling**: Tailwind CSS 3.3
- **Icons**: Lucide React 0.263
- **Backend Simulation**: json-server 0.17
- **Package Manager**: npm

## 📦 Project Structure

```
enhanced-product-catalog/
├── src/
│   ├── ProductCatalog.jsx       # Main component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies
├── db.json                     # json-server database
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd enhanced-product-catalog
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the json-server** (in a separate terminal)
```bash
npm run server
```

The server will start at `http://localhost:3000`

4. **Start the development server** (in another terminal)
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## 📝 Available Scripts

### `npm run dev`
Starts the Vite development server with hot module replacement (HMR)

### `npm run build`
Builds the application for production in the `dist` folder

### `npm run preview`
Previews the production build locally

### `npm run server`
Starts json-server on port 3000 with `db.json` as the database

## 🎮 Usage Guide

### Adding a Product
1. Click the **"Add Product"** button in the top-right
2. Fill in the form:
   - Product Title (required)
   - Category (required)
   - Price (required, must be positive number)
3. Click **"Add Product"**
4. See success toast notification

### Editing a Product
1. Find the product in the table
2. Click the **Edit** (pencil) icon
3. Modify the fields
4. Click **"Update Product"**
5. See success toast notification

### Deleting a Product
1. Find the product in the table
2. Click the **Delete** (trash) icon
3. Confirm deletion in the modal
4. See success toast notification

### Searching Products
1. Type in the **Search** box
2. Results filter in real-time
3. Search is case-insensitive

### Filtering by Category
1. Click the **Category** dropdown
2. Select a category or "All" to reset
3. Results update instantly

### Sorting Products
1. Click the **Sort by...** dropdown
2. Select sorting option:
   - Price: Low → High
   - Price: High → Low
   - Title: A → Z
   - Title: Z → A
3. Results re-sort instantly

### Pagination
- Products display 10 per page
- Use **Previous/Next** buttons or click page numbers
- Pagination updates based on search/filter results

## 🎨 Design Features

- **Gradient Background**: Soft slate gradient for visual appeal
- **Card-Based Layout**: Clean, organized information hierarchy
- **Color System**: Blue accents for primary actions, amber for expensive items
- **Icons**: Lucide React icons for visual clarity
- **Typography**: Clear hierarchy with semantic font sizes
- **Spacing**: Generous padding and margins for breathing room
- **Shadows**: Subtle shadows for depth perception
- **Hover States**: Interactive feedback on buttons and rows

## 🔧 Configuration

### Tailwind CSS
Customized theme in `tailwind.config.js`:
- Custom slate color palette
- Responsive grid system
- Extended animations

### Vite
Development server configured in `vite.config.js`:
- Port 5173
- Auto-open on start
- Source maps for debugging

### json-server
Mock API in `db.json`:
- RESTful endpoints for CRUD operations
- Persistent storage during session
- Automatic ID generation

## 📊 Database Schema

### Products Collection
```json
{
  "id": 1,
  "title": "Product Name",
  "category": "Electronics",
  "price": 99.99
}
```

## 🚨 Error Handling

- **Network Errors**: Displayed in alert box with error message
- **Validation Errors**: Shown in red below form fields
- **API Errors**: Caught and displayed in toasts
- **Loading State**: Spinner shown while fetching data

## 📱 Responsive Breakpoints

- **Mobile**: Full-width single column (< 640px)
- **Tablet**: Two columns (640px - 1024px)
- **Desktop**: Four-column grid (1024px+)

## 🔐 Security Considerations

- Input validation before submission
- CORS enabled for json-server communication
- No sensitive data stored in localStorage
- XSS protection through React's built-in escaping

## 🐛 Troubleshooting

### json-server not starting
```bash
# Clear port 3000
lsof -ti:3000 | xargs kill -9
npm run server
```

### Vite dev server issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### CORS errors
- Ensure json-server is running on port 3000
- Check network tab in browser DevTools
- Verify API URLs in ProductCatalog.jsx

## 📈 Performance Optimizations

- **Memoization**: useMemo for expensive calculations
- **Callback Optimization**: useCallback for event handlers
- **Code Splitting**: Lazy loading via Vite
- **CSS Optimization**: Tailwind CSS purging unused styles
- **Image Optimization**: Lucide React SVG icons

## 🎓 Learning Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [json-server](https://github.com/typicode/json-server)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a demonstration of advanced React frontend development with modern tooling and best practices.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for utility-first styling
- Vite for lightning-fast development
- Lucide React for beautiful icons

---

**Happy coding!** 🎉

For issues or feature requests, please create an issue on the repository.
