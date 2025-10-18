# 🚀 Full-Stack Hello World Application

A simple yet elegant full-stack application demonstrating a React frontend and Node.js backend, fully containerized with Docker.

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 📸 Screenshots

### Application Running
![Application Screenshot 1](Screenshot%202025-10-18%20010300.png)

### Docker Containers
![Application Screenshot 2](Screenshot%202025-10-18%20010554.png)

## ✨ Features

- ✅ Modern React frontend with Vite
- ✅ RESTful Express backend API
- ✅ Beautiful gradient UI design
- ✅ Fully Dockerized services
- ✅ Docker Compose orchestration
- ✅ CORS enabled for cross-origin requests
- ✅ Hot reload in development
- ✅ Production-ready containerization

## 🛠️ Tech Stack

### Frontend
- **React** - A JavaScript library for building user interfaces
- **Vite** - Next generation frontend tooling (fast build tool and dev server)
- **Modern CSS** - Beautiful gradient design with glassmorphism effects

### Backend
- **Node.js** - JavaScript runtime built on Chrome's V8 engine
- **Express** - Fast, unopinionated, minimalist web framework
- **CORS** - Cross-origin resource sharing middleware

### DevOps
- **Docker** - Platform for developing, shipping, and running applications
- **Docker Compose** - Tool for defining and running multi-container Docker applications

## 📦 Project Structure

```
docker-task/
│
├── frontend/                   # React frontend application
│   ├── src/
│   │   ├── App.jsx            # Main application component
│   │   ├── App.css            # Application styles
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles
│   ├── index.html             # HTML template
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── Dockerfile             # Frontend Docker image
│   └── .dockerignore          # Docker ignore patterns
│
├── backend/                    # Node.js backend application
│   ├── server.js              # Express server
│   ├── package.json           # Backend dependencies
│   ├── Dockerfile             # Backend Docker image
│   └── .dockerignore          # Docker ignore patterns
│
├── docker-compose.yml          # Docker Compose configuration
├── .gitignore                 # Git ignore patterns
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- [Docker](https://www.docker.com/get-started) (version 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0+)
- [Git](https://git-scm.com/) (optional, for cloning)

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd docker-task
   ```

2. **Build and start the containers**
   ```bash
   docker-compose up --build
   ```
   
   Or run in detached mode (background):
   ```bash
   docker-compose up --build -d
   ```

3. **Access the applications**
   - 🎨 **Frontend**: [http://localhost:3000](http://localhost:3000)
   - 🔙 **Backend API**: [http://localhost:5000](http://localhost:5000)

4. **Stop the containers**
   ```bash
   docker-compose down
   ```

## 🐳 Docker Commands Cheat Sheet

### Build & Start
```bash
# Build all services
docker-compose build

# Build specific service
docker-compose build frontend
docker-compose build backend

# Start all services (foreground)
docker-compose up

# Start all services (background/detached)
docker-compose up -d

# Build and start
docker-compose up --build
```

### Stop & Remove
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Stop and remove everything (containers, networks, volumes, images)
docker-compose down --rmi all -v
```

### View Logs
```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs frontend
docker-compose logs backend

# Follow logs in real-time
docker-compose logs -f

# View last 50 lines
docker-compose logs --tail=50
```

### Container Management
```bash
# List running containers
docker-compose ps

# Restart services
docker-compose restart

# Restart specific service
docker-compose restart frontend

# Execute command in running container
docker-compose exec backend sh
docker-compose exec frontend sh
```

## 📡 API Endpoints

### Backend Routes

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| GET | `/` | Health check | `{ "message": "Hello World from Backend!" }` |
| GET | `/api/hello` | Hello World with timestamp | `{ "message": "Hello World!", "timestamp": "ISO-8601" }` |

### Example API Calls

```bash
# Health check
curl http://localhost:5000/

# Get hello message
curl http://localhost:5000/api/hello
```

## 💻 Local Development (Without Docker)

If you want to run the applications locally without Docker:

### Backend Setup
```bash
cd backend
npm install
npm start
```
Backend will be available at: http://localhost:5000

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend will be available at: http://localhost:3000

## 🔧 Configuration

### Environment Variables

#### Backend
- `PORT` - Server port (default: `5000`)

You can modify environment variables in `docker-compose.yml`:
```yaml
environment:
  - PORT=5000
  - NODE_ENV=development
```

### Port Configuration

To change the ports, modify `docker-compose.yml`:
```yaml
ports:
  - "YOUR_PORT:3000"  # Frontend
  - "YOUR_PORT:5000"  # Backend
```

## 🎨 Customization

### Frontend Styling
- Modify `frontend/src/App.css` for component styles
- Modify `frontend/src/index.css` for global styles
- Gradient colors can be changed in the `.App-header` CSS class

### Backend Routes
- Add new routes in `backend/server.js`
- Follow the Express.js routing pattern

## 📝 Notes

- The frontend is configured to fetch data from `http://localhost:5000`
- CORS is enabled on the backend to allow cross-origin requests
- Both services are connected via Docker network (`app-network`)
- Containers are set to restart unless manually stopped

## 🐛 Troubleshooting

### Port Already in Use
If you get a port conflict error:
```bash
# Find process using the port
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # macOS/Linux

# Kill the process or change the port in docker-compose.yml
```

### Container Fails to Start
```bash
# Check logs
docker-compose logs

# Rebuild from scratch
docker-compose down -v
docker-compose up --build
```

### Network Issues
```bash
# Remove and recreate networks
docker network prune
docker-compose up
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Future Enhancements

- [ ] Add PostgreSQL/MongoDB database integration
- [ ] Implement user authentication (JWT)
- [ ] Add production Dockerfile with multi-stage builds
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Add comprehensive testing (Jest, React Testing Library)
- [ ] Implement error handling and logging
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Set up monitoring and health checks
- [ ] Add nginx reverse proxy
- [ ] Implement environment-based configuration

## 👨‍💻 Author

Built with ❤️ using React, Node.js, Express, and Docker

## 🌟 Show your support

Give a ⭐️ if this project helped you!

---

**Happy Coding!** 🚀
