# Gentrax Tracking Application

A modern tracking application for real-time vehicle tracking and route management.

## Features

- 🗺️ **Real-time Tracking**: Live vehicle tracking with Mapbox integration
- 📊 **Route Management**: Get optimized routes between points
- 📈 **Analytics Dashboard**: KPI monitoring and statistics
- 🔐 **Authentication**: Secure login system
- 📱 **Responsive Design**: Modern UI with Tailwind CSS

## Tech Stack

### Frontend

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Mapbox GL** - Interactive maps and routing

## Dependencies

The project uses the following key dependencies:

- ✅ **formik** - Form management and validation
- ✅ **chart.js** & **react-chartjs-2** - Professional charting library
- ✅ **gsap** - Animation library for smooth transitions
- ✅ **mapbox-gl** - Interactive maps and routing

## Getting Started

### Prerequisites

- Node.js 22+
- bun

### Installation

1. **Install dependencies:**

```bash
bun install
```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:

   ```env
   VITE_MAPBOX_TOKEN=your_mapbox_token_here

   # Development Environment
   NODE_ENV=development
   ```

### Running the Application

1. **Start the development server:**

```bash
bun run dev
```

2. **Open your browser:**
   Navigate to `http://localhost:5173`

## Mapbox Integration

### Features

- **Route Fetching**: Get optimized routes between coordinates using Mapbox Directions API
- **Interactive Maps**: Real-time map rendering with Mapbox GL JS
- **Multiple Routes**: Display multiple routes with different colors
- **Responsive Design**: Maps adapt to different screen sizes

### Usage Examples

#### Fetching Routes

The application automatically fetches routes for the configured waypoints:

```javascript
const routesConfig = [
  { start: [73.763, 20.002], end: [73.83, 20.025], color: '#ff0000' },
  { start: [73.77, 20.015], end: [73.81, 20.045], color: '#007bff' },
];
```

## Development

### Adding New Features

1. **Create new components in `src/components/`**
2. **Add new pages in `src/pages/`**
3. **Create custom hooks in `src/hooks/`**
4. **Update routing in `src/routes/`**

## Performance Benefits

- **Fast Map Rendering**: Mapbox GL JS for smooth map interactions
- **Efficient Data Fetching**: React Query for optimized API calls
- **Professional UI**: Chart.js for beautiful data visualization
- **Smooth Animations**: GSAP for engaging user experience
- **Responsive Design**: Tailwind CSS for mobile-first approach

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
