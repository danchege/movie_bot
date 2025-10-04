# 🎬 MovieBot

A full-stack MERN application for discovering, recommending, and reviewing movies.

## 📋 Features

- **Movie Discovery**: Browse new and popular movies
- **Personalized Recommendations**: Get movie suggestions tailored to your preferences
- **Upcoming Releases**: Stay updated on movies coming soon
- **Search Functionality**: Find movies quickly with the search bar
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### Package Manager
- **pnpm** - Fast, disk space efficient package manager

## 📁 Project Structure

```
moviebot/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── MovieSection.jsx
│   │   │   └── MovieCard.jsx
│   │   ├── services/      # API service layer
│   │   │   └── api.js
│   │   ├── App.jsx        # Main App component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles with Tailwind
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                # Backend Express application
│   ├── routes/           # API routes
│   │   ├── movies.js
│   │   ├── recommendations.js
│   │   └── upcoming.js
│   ├── index.js          # Server entry point
│   └── package.json
│
├── .env                  # Environment variables
├── package.json          # Root package.json with scripts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher)
- **pnpm** (Install with: `npm install -g pnpm`)
- **MongoDB** (Running locally or have a MongoDB URI)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd moviebot
   ```

2. **Install all dependencies**
   ```bash
   pnpm install:all
   ```
   This will install dependencies for root, client, and server.

   Or install individually:
   ```bash
   # Install root dependencies
   pnpm install
   
   # Install server dependencies
   cd server
   pnpm install
   
   # Install client dependencies
   cd ../client
   pnpm install
   ```

3. **Configure environment variables**
   
   The `.env` file in the root directory contains:
   ```env
   PORT=5000
   MONGO_URL=mongodb://localhost:27017/moviebot
   JWT_SECRET=supersecretkey
   ```
   
   Update these values as needed for your setup.

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # On Linux/Mac
   sudo systemctl start mongod
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

### Running the Application

#### Option 1: Run Everything Together (Recommended)

From the root directory:
```bash
pnpm dev
```
This will start both the backend server and frontend development server concurrently.

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

#### Option 2: Run Separately

**Terminal 1 - Backend Server:**
```bash
cd server
pnpm start
```

**Terminal 2 - Frontend Dev Server:**
```bash
cd client
pnpm dev
```

## 📡 API Endpoints

All endpoints return JSON responses.

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/:id` - Get a specific movie by ID

### Recommendations
- `GET /api/recommendations` - Get personalized movie recommendations

### Upcoming Movies
- `GET /api/upcoming` - Get upcoming movie releases

### Example Response
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": 1,
      "title": "The Shawshank Redemption",
      "year": 1994,
      "rating": 9.3,
      "genre": "Drama",
      "description": "Two imprisoned men bond over...",
      "poster": "https://..."
    }
  ]
}
```

## 🎨 Frontend Components

### Main Components
- **Navbar**: Navigation bar with branding and links
- **SearchBar**: Search input for finding movies
- **MovieSection**: Container for displaying groups of movies
- **MovieCard**: Individual movie display card

### API Service Layer
Located in `client/src/services/api.js`, provides:
- `moviesAPI.getAll()` - Fetch all movies
- `moviesAPI.getById(id)` - Fetch specific movie
- `recommendationsAPI.getAll()` - Fetch recommendations
- `upcomingAPI.getAll()` - Fetch upcoming movies

## 🔧 Available Scripts

### Root Directory
- `pnpm dev` - Run both client and server concurrently
- `pnpm install:all` - Install all dependencies (root, client, server)
- `pnpm client` - Run only the client dev server
- `pnpm server` - Run only the backend server

### Client Directory (`/client`)
- `pnpm dev` - Start Vite dev server on port 3000
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build

### Server Directory (`/server`)
- `pnpm start` - Start the Express server
- `pnpm dev` - Start with nodemon for auto-reload

## 🗄️ Database

Currently, the backend is configured to connect to MongoDB but does not include schemas yet. You can add Mongoose schemas in a `server/models/` directory as needed.

Example connection setup is in `server/index.js`:
```javascript
mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/moviebot')
```

## 🚧 Next Steps / TODO

- [ ] Add MongoDB schemas/models
- [ ] Implement user authentication
- [ ] Add movie review functionality
- [ ] Integrate with external movie APIs (TMDB, OMDB)
- [ ] Add user ratings and watchlist features
- [ ] Implement advanced search and filtering
- [ ] Add movie trailer integration
- [ ] Create admin dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Your Name

---

**Happy coding! 🎉**
