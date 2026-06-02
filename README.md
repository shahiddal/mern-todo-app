# MERN Todo App

A full-stack Todo Application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). This application allows users to register, log in, and manage their daily tasks efficiently.

## Features

- User Registration
- User Login Authentication
- Protected Routes
- Create New Tasks
- Update Existing Tasks
- Delete Tasks
- Responsive User Interface
- MongoDB Database Integration

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- fech api

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```bash
mern-todo-app/
│
├── backend/
│   ├── dbconfig.js
│   ├── index.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/shahiddal/mern-todo-app.git
cd mern-todo-app
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

## Future Improvements

- Task Categories
- Task Priority Levels
- Due Dates
- Dark Mode
- User Profile Management

## Author

**Shahid Dal**

GitHub: https://github.com/shahiddal

## License

This project is open-source and available under the MIT License.
