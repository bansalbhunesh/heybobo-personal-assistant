# Hey Bobo - Personal Assistant App

A modern, responsive web application that serves as your personal assistant with task management, weather updates, and quick access features.

## Features

- 🔐 **Authentication**: Secure login and signup with JWT
- 📝 **Task Management**: Create, edit, delete, and track tasks
- 🌤️ **Weather Integration**: Live weather data from OpenWeather API
- 🎯 **Quick Actions**: Grooming, Health, Fitness, and Tutoring assistants
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- ⚡ **Real-time Updates**: Instant task updates and status changes

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenWeather API key

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd heybobo_app_local
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/heybobo?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
PORT=8080
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:
```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
VITE_API_URL=http://localhost:8080
```

Start the frontend development server:
```bash
npm run dev
```

### 4. Get API Keys

#### OpenWeather API
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key
4. Add it to your frontend `.env` file

#### MongoDB Atlas
1. Visit [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string
4. Add it to your backend `.env` file

## Deployment

### Backend Deployment (Render/Heroku)

#### Option 1: Render
1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard

#### Option 2: Heroku
1. Install Heroku CLI
2. Login to Heroku: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add environment variables: `heroku config:set MONGODB_URI=your_uri`
5. Deploy: `git push heroku main`

### Frontend Deployment (Vercel/Netlify)

#### Option 1: Vercel
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables in Vercel dashboard
5. Deploy

#### Option 2: Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard
5. Deploy

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Tasks
- `GET /tasks` - Get user's tasks
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

## Project Structure

```
heybobo_app_local/
├── backend/
│   ├── src/
│   │   ├── config.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   └── routes/
│   │       ├── auth.js
│   │       └── tasks.js
│   ├── server.js
│   ├── package.json
│   └── Procfile
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── QuickButtons.jsx
    │   │   ├── TaskItem.jsx
    │   │   └── WeatherCard.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   └── Signup.jsx
    │   ├── styles/
    │   │   └── index.css
    │   ├── api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    ├── vercel.json
    └── netlify.toml
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
