# Development Guide

## Development Workflow

### 1. Starting Development
```bash
# Terminal 1: Start json-server
npm run server

# Terminal 2: Start Vite dev server
npm run dev
```

### 2. Code Organization

**ProductCatalog.jsx** contains:
- `Toast` Component: Toast notification system
- `LoadingSpinner` Component: Loading state indicator
- `ProductForm` Component: Modal form for add/edit
- `ProductCatalog` Component: Main application component

### 3. Key Hooks & Patterns

#### State Management
- `useState`: Local component state for products, UI state, forms
- `useEffect`: Data fetching on component mount
- `useMemo`: Memoizing filtered, sorted, and paginated data
- `useCallback`: Memoizing toast function to prevent recreations

#### Performance Patterns
```javascript
// Memoize expensive calculations
const filtered = useMemo(() => {
  return products.filter(/* ... */);
}, [products, searchQuery, selectedCategory]);

// Memoize callbacks to prevent unnecessary re-renders
const addToast = useCallback((message, type) => {
  // ...
}, []);
```

### 4. Data Flow

```
User Action
    ↓
Event Handler (onClick, onChange)
    ↓
API Call (if needed)
    ↓
Update State (setProducts, setLoading, etc)
    ↓
Re-render & Display Results
    ↓
Show Toast Notification
```

### 5. Form Validation

The form validates:
1. **Title**: Must not be empty
2. **Category**: Must be selected
3. **Price**: Must be a positive number

Errors appear in real-time as red text below fields.

### 6. API Endpoints (json-server)

```
GET    /products           - Fetch all products
GET    /products/:id       - Fetch single product
POST   /products           - Add new product
PUT    /products/:id       - Update product
DELETE /products/:id       - Delete product
```

### 7. Testing Workflow

#### Manual Testing Checklist

**Add Product**
- [ ] Click "Add Product" button
- [ ] Leave title empty, see error
- [ ] Enter title, leave category empty, see error
- [ ] Enter price as negative, see error
- [ ] Fill form correctly, click "Add Product"
- [ ] See success toast
- [ ] Product appears in table
- [ ] Statistics update

**Edit Product**
- [ ] Click Edit icon on product
- [ ] Modify fields
- [ ] Click "Update Product"
- [ ] See success toast
- [ ] Changes reflected in table

**Delete Product**
- [ ] Click Delete icon
- [ ] Confirm deletion
- [ ] Product removed from table
- [ ] See success toast
- [ ] Statistics update

**Search**
- [ ] Type in search box
- [ ] Results filter in real-time
- [ ] Clear search, all products return
- [ ] Search is case-insensitive

**Filter**
- [ ] Select category filter
- [ ] Only products in category show
- [ ] Select "All", all products return

**Sort**
- [ ] Sort by price low-high (ascending)
- [ ] Sort by price high-low (descending)
- [ ] Sort by title A-Z (ascending)
- [ ] Sort by title Z-A (descending)
- [ ] Sorting applies to filtered results

**Pagination**
- [ ] Products show 10 per page
- [ ] Click page numbers
- [ ] Click Previous/Next buttons
- [ ] Pagination updates with search/filter
- [ ] Total shows correct count

**UI/UX**
- [ ] Expensive products highlighted in amber
- [ ] Trending icon shows on expensive items
- [ ] Table is responsive on mobile
- [ ] Loading spinner shows on startup
- [ ] Toasts auto-dismiss after 3 seconds
- [ ] Modal has smooth scale animation

### 8. Debugging Tips

#### Check Network Issues
```javascript
// Open DevTools Network tab
// Filter by XHR
// Check request/response in json-server call
```

#### Debug State Changes
```javascript
// Add console.log in effects
useEffect(() => {
  console.log('Products updated:', products);
}, [products]);
```

#### Check CORS
```javascript
// json-server should be running on :3000
// Vite running on :5173
// Check browser console for CORS errors
```

### 9. Common Issues & Solutions

**Issue**: "Failed to load products" on startup
- **Solution**: Ensure json-server is running with `npm run server`

**Issue**: Changes don't appear after add/edit
- **Solution**: Check Network tab to ensure API call succeeded

**Issue**: Pagination not working
- **Solution**: Check `currentPage` state and `itemsPerPage` constant

**Issue**: Form validation not showing errors
- **Solution**: Verify `validateForm()` function is called before submit

### 10. Performance Monitoring

Watch for:
- Unnecessary re-renders (use React DevTools Profiler)
- Large product lists (pagination keeps this efficient)
- Memory leaks (useEffect cleanup)

### 11. Building for Production

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview

# Deploy dist/ folder to hosting
```

## Best Practices

1. **Always validate user input** before API calls
2. **Show loading states** during async operations
3. **Provide feedback** via toasts for all actions
4. **Reset pagination** when filters change
5. **Memoize** expensive calculations
6. **Use semantic HTML** for accessibility
7. **Test edge cases** (empty products, large numbers)

## Next Steps for Enhancement

- Add product images
- Implement bulk operations
- Add export to CSV/Excel
- Implement advanced search (regex)
- Add product details modal
- Implement localStorage for auto-save
- Add dark mode toggle
- Implement undo/redo functionality
