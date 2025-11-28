# Full Stack Online Ticket Booking System

A complete ticket booking system with Spring Boot backend and React frontend.

## 🏗️ Architecture

- **Backend**: Spring Boot (Java 21) with MySQL
- **Frontend**: React with TypeScript and Tailwind CSS
- **Database**: MySQL 8.0
- **Authentication**: JWT-based authentication

## 🚀 Quick Start

### Prerequisites
- Java 21
- Node.js (v16+)
- Docker Desktop
- Maven

### Option 1: Run Everything at Once
```bash
# Double-click or run from command line
start-fullstack.bat
```

### Option 2: Run Services Individually

#### 1. Start Database
```bash
cd Backend
docker-compose up -d mysql
```

#### 2. Start Backend
```bash
cd Backend
mvnw.cmd spring-boot:run
```

#### 3. Start Frontend
```bash
cd frontend
npm install
npm start
```

## 🌐 Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:1010
- **Database**: localhost:3306

## 📋 Configuration

### Backend Configuration
- **Port**: 1010
- **Database**: MySQL (deploying database)
- **CORS**: Configured for localhost:3000

### Frontend Configuration
- **Port**: 3000
- **Proxy**: Points to backend at localhost:1010
- **API Base URL**: http://localhost:1010

## 🔧 Manual Setup

### Database Setup
1. Ensure Docker is running
2. Start MySQL container:
   ```bash
   cd Backend
   docker-compose up -d mysql
   ```

### Backend Setup
1. Navigate to Backend folder
2. Install dependencies and run:
   ```bash
   mvnw.cmd clean install
   mvnw.cmd spring-boot:run
   ```

### Frontend Setup
1. Navigate to frontend folder
2. Install dependencies and run:
   ```bash
   npm install
   npm start
   ```

## 🛠️ Development

### Backend Development
- Main application: `OnlineTicketApplication.java`
- Controllers: `src/main/java/OnlineTicket/controller/`
- Services: `src/main/java/OnlineTicket/service/`
- Models: `src/main/java/OnlineTicket/model/`

### Frontend Development
- Main app: `src/App.tsx`
- Components: `src/components/`
- Pages: `src/pages/`
- API utilities: `src/utils/api.ts`

## 🔍 Testing Connection

The system includes automatic connection testing. Check browser console for connection status.

## 📝 API Endpoints

### Public Endpoints
- `GET /api/public/events` - Get public events
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Protected Endpoints (Require Authentication)
- `GET /api/events` - Get all events
- `POST /api/bookings` - Create booking
- `GET /api/users/profile` - Get user profile

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Backend (1010): Change `server.port` in `application.properties`
   - Frontend (3000): Use `npm start -- --port 3001`

2. **Database Connection Failed**
   - Ensure Docker is running
   - Check MySQL container: `docker ps`
   - Restart MySQL: `docker-compose restart mysql`

3. **CORS Issues**
   - Verify `app.cors.allowed-origins` in `application.properties`
   - Check proxy setting in `package.json`

4. **Frontend Can't Connect to Backend**
   - Ensure backend is running on port 1010
   - Check API base URL in `src/utils/api.ts`

### Logs
- **Backend logs**: Check console where Spring Boot is running
- **Frontend logs**: Check browser developer console
- **Database logs**: `docker-compose logs mysql`

## 🔄 Stopping Services

### Stop All Services
```bash
# Stop frontend: Ctrl+C in terminal
# Stop backend: Ctrl+C in terminal
# Stop database:
cd Backend
docker-compose down
```

## 📦 Production Build

### Frontend Production Build
```bash
cd frontend
npm run build
```

### Backend Production Build
```bash
cd Backend
mvnw.cmd clean package
java -jar target/OnlineTicket-0.0.1-SNAPSHOT.jar
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

This project is for educational purposes.