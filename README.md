# Frontend Setup and Installation

## Prerequisites
- Node.js v18+
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration (Optional)
Create a `.env` file if you need to customize the API URL:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server
```bash
npm run dev
```

Application will start on `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Features

### Authentication
- User registration with validation
- Secure login with JWT
- Protected routes
- Auto-redirect if not authenticated

### Posts
- Create posts with character limit (200 chars)
- Real-time character counter
- Visual feedback (color changes at limits)

### Feed
- View posts from followed users
- Pagination controls
- Empty state when no follows
- Automatic refresh after creating posts

### UI/UX
- Responsive design
- Tailwind CSS styling
- Loading states
- Error handling
- Toast notifications

## Project Structure

```
src/
├── components/
│   ├── CreatePost.jsx      # Post creation component
│   ├── Navbar.jsx           # Navigation bar
│   ├── PostCard.jsx         # Individual post display
│   └── PrivateRoute.jsx     # Protected route wrapper
├── context/
│   └── AuthContext.jsx      # Authentication state management
├── pages/
│   ├── Home.jsx             # Main feed page
│   ├── Login.jsx            # Login page
│   └── Register.jsx         # Registration page
├── utils/
│   ├── api.js               # Axios configuration
│   └── date.js              # Date formatting utilities
├── App.jsx                  # Main app component
├── index.css                # Global styles + Tailwind
└── main.jsx                 # App entry point
```

## Customization

### Tailwind Configuration
Edit `tailwind.config.js` to customize:
- Colors
- Fonts
- Spacing
- Breakpoints

### API Configuration
Edit `src/utils/api.js` to customize:
- Base URL
- Request interceptors
- Response handling
- Error handling

## Building for Production

### 1. Build
```bash
npm run build
```

Builds the app for production to the `dist` folder.

### 2. Preview Build
```bash
npm run preview
```

Preview the production build locally.

### 3. Deploy
The `dist` folder can be deployed to:
- **Vercel** - `npm install -g vercel && vercel`
- **Netlify** - Drag and drop `dist` folder
- **GitHub Pages**
- **Railway**
- Any static hosting service

## Troubleshooting

### API Connection Error
- Ensure backend is running on `http://localhost:5000`
- Check CORS settings in backend
- Verify API URL in `vite.config.js` proxy settings

### Build Errors
- Clear node_modules and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

### Hot Reload Not Working
- Restart development server
- Clear browser cache
- Check file permissions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Recommended VS Code Extensions

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
