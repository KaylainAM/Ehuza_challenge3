# Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```
⏱️ Takes ~30 seconds

### Step 2: Start json-server (Terminal 1)
```bash
npm run server
```
You'll see:
```
  ✓ Listening on 3000
```

### Step 3: Start Dev Server (Terminal 2)
```bash
npm run dev
```
Browser opens automatically to `http://localhost:5173`

### Done! 🎉
You now have a fully functional Product Catalog running!

---

## 📋 What You Can Do

### Right Away
- ✅ View 12 sample products
- ✅ Add a new product (click "Add Product")
- ✅ Search products (type in search box)
- ✅ Filter by category
- ✅ Sort by price or title
- ✅ Edit products (click pencil icon)
- ✅ Delete products (click trash icon)
- ✅ See statistics (total & average price)

### Try These First
1. **Add a Product**
   - Click "Add Product" button
   - Title: "Test Product"
   - Category: Select from dropdown
   - Price: 99.99
   - Click "Add Product"

2. **Search**
   - Type "Wireless" in search box
   - See results filter in real-time

3. **Sort**
   - Click "Sort by..." dropdown
   - Try "Price: High → Low"
   - Products re-sort instantly

4. **Filter**
   - Click Category dropdown
   - Select "Electronics"
   - See only electronics products

---

## 🎨 Key Features

| Feature | Status |
|---------|--------|
| Add/Edit/Delete Products | ✅ |
| Real-time Search | ✅ |
| Category Filter | ✅ |
| Price & Title Sorting | ✅ |
| Form Validation | ✅ |
| Pagination (10 per page) | ✅ |
| Toast Notifications | ✅ |
| Loading States | ✅ |
| Statistics Display | ✅ |
| Responsive Design | ✅ |
| Error Handling | ✅ |

---

## 🐛 Troubleshooting

### Problem: "Failed to load products"
```bash
# Kill any process on port 3000
lsof -ti:3000 | xargs kill -9
# Restart json-server
npm run server
```

### Problem: Port 5173 already in use
```bash
# Kill process on 5173
lsof -ti:5173 | xargs kill -9
# Restart dev server
npm run dev
```

### Problem: CORS error
- Make sure json-server is running (Terminal 1)
- It should show "Listening on 3000"
- Then start dev server (Terminal 2)

---

## 📁 Project Files

```
enhanced-product-catalog/
├── src/
│   ├── ProductCatalog.jsx     ← Main component (all logic)
│   ├── main.jsx               ← React entry point
│   └── index.css              ← Global styles
├── index.html                 ← HTML template
├── package.json              ← Dependencies
├── db.json                   ← Sample data
├── vite.config.js            ← Build config
├── tailwind.config.js        ← CSS config
├── README.md                 ← Full documentation
└── DEVELOPMENT.md            ← Developer guide
```

---

## 🎯 Next Steps

1. **Customize Data**: Edit `db.json` to change sample products
2. **Add Features**: 
   - Product images
   - Bulk operations
   - CSV export
3. **Deploy**: Build for production
   ```bash
   npm run build
   # dist/ folder ready to upload
   ```
4. **Read Full Docs**: Open `README.md` for complete feature list

---

## 📊 What's Inside

### ProductCatalog Component (20KB)
- State management with hooks
- CRUD operations (Create, Read, Update, Delete)
- Search & filter logic
- Pagination system
- Form validation
- Toast notifications
- Loading spinner
- Responsive design

### UI Components
- Toast notification system
- Loading spinner
- Product form modal
- Statistics cards
- Product table
- Pagination controls

### Styling
- Tailwind CSS (utility-first)
- Custom animations
- Responsive grid layout
- Dark-friendly color palette
- Hover effects

---

## 💡 Pro Tips

1. **Search is instant**: Type while you wait, no button needed
2. **Pagination resets**: When you search/filter, pagination goes to page 1
3. **Expensive items**: Highlighted in amber if price > average
4. **Form validation**: Red error messages appear instantly
5. **Toasts auto-dismiss**: After 3 seconds, notifications disappear
6. **Keyboard friendly**: Tab through form fields and buttons

---

## 🔗 Useful Commands

```bash
# Install dependencies
npm install

# Start json-server (port 3000)
npm run server

# Start dev server (port 5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

**Questions?** Check `DEVELOPMENT.md` for detailed documentation.

**Ready to code?** Start with `npm run server` & `npm run dev`!

Happy building! 🎉
