
# 🚀 Multi-Typer — Real-Time Multiplayer Typing Game


<div align="center">

![Angular](https://img.shields.io/badge/Angular%2021-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS%2011-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL%2016-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![NGINX](https://img.shields.io/badge/NGINX-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Neon](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black)
![Upstash](https://img.shields.io/badge/Upstash-00C98D?style=for-the-badge&logo=upstash&logoColor=white)

</div>


A full-stack, real-time multiplayer typing game where players compete against each other, track their typing performance, and climb the leaderboard.

**Maintained by [Mohit Kumar](https://github.com/Mohit-kumar123)**

---

## ✨ Key Features

- Real-time multiplayer typing competitions
- Create and join multiplayer rooms
- Live player progress and synchronized countdowns
- Real-time WPM and accuracy tracking
- Character-level typing feedback
- JWT-based authentication and protected routes
- Persistent leaderboards and player statistics
- Redis-powered game state management
- Responsive user interface

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 21, TypeScript, SCSS |
| State Management | Angular Signals |
| Backend | NestJS 11, TypeScript |
| Database | PostgreSQL 16 |
| ORM | Sequelize 6 |
| Cache & Game State | Redis |
| Real-Time Communication | Socket.IO |
| Authentication | JWT, Passport.js, bcrypt |
| Database Hosting | Neon PostgreSQL |
| Redis Hosting | Upstash |
| Infrastructure | Docker, Docker Compose, Nginx |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Angular Frontend] <-->|REST API and WebSockets| B[NestJS Backend]
    B <-->|Sequelize ORM| C[Neon PostgreSQL]
    B <-->|Redis Client| D[Upstash Redis]
```

### Frontend

- Standalone Angular components
- Angular Signals for reactive state management
- HTTP interceptors and route guards
- Socket.IO client integration
- Dynamic typing and progress visualization

### Backend

- Modular NestJS architecture
- REST APIs and WebSocket gateways
- Room creation and lifecycle management
- JWT access and refresh tokens
- PostgreSQL integration using Sequelize
- Redis-based real-time game state

---

## 📁 Project Structure

```text
MultiUser-Typer-Game/
├── client/
│   ├── src/
│   │   └── app/
│   │       ├── game-dashboard/
│   │       ├── gamelobby/
│   │       ├── leaderboard/
│   │       ├── identity/
│   │       └── services/
│   └── proxy.conf.json
├── server/
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── rooms/
│   │   ├── paragraph/
│   │   ├── leaderboard/
│   │   ├── redis/
│   │   ├── database/
│   │   └── config/
│   ├── config/
│   ├── migrations/
│   └── .env.example
├── nginx/
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 22.12+ (tested with Node.js 22.17.1)
- npm
- Git
- PostgreSQL database
- Redis database

Local PostgreSQL and Redis installations are not required when using Neon and Upstash.

### 1. Clone the repository

```bash
git clone https://github.com/Mohit-kumar123/MultiUser-Typer-Game.git
cd MultiUser-Typer-Game
```

### 2. Install backend dependencies

```bash
cd server
npm ci
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
# PostgreSQL
DATABASE_TYPE=postgres
DATABASE_HOST=your_postgres_host
DATABASE_PORT=5432
DATABASE_USER=your_database_user
DATABASE_PASSWORD=your_database_password
DB_NAME=multityper
DATABASE_SSL=true

# Redis
REDIS_HOST=your_redis_host
REDIS_PORT=6379
REDIS_USERNAME=default
REDIS_PASSWORD=your_redis_password
REDIS_TLS=true
REDIS_TTL=3600
REDIS_DB=0

# Authentication
JWT_SECRET=your_strong_random_jwt_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_DAYS=7

# Server
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:4200
```

Never commit actual database credentials or `.env` files.

### 4. Run database migrations

```bash
npx sequelize-cli db:migrate --config=config/config.js
```

The migrations create:

- Users table
- Paragraphs table with initial typing content
- Player statistics columns

### 5. Start the backend

```bash
npm run start:dev
```

### 6. Start the frontend

Open a separate terminal:

```bash
cd client
npm ci
npm start
```

### 7. Access the application

| Service | URL |
|---|---|
| Frontend | http://localhost:4200 |
| Backend | http://localhost:3000 |

Angular's development proxy forwards API and WebSocket requests to the backend.

---

## 🎮 Game Flow

1. Register or log in.
2. Create or join a multiplayer room.
3. Wait for other players.
4. Start the synchronized countdown.
5. Complete the typing challenge.
6. Track live WPM, accuracy, and progress.
7. View race results and leaderboard statistics.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/logout` | Logout user |
| POST | `/api/token/refresh` | Refresh access token |
| GET | `/api/users/profile` | Retrieve user profile |
| GET | `/paragraphs/random` | Retrieve typing paragraph |
| GET | `/api/leaderboard/getStats` | Retrieve leaderboard |

### WebSocket Events

- `create-room`
- `join-room`
- `leave-room`
- `destroy-room`
- `get-room`
- `get-all-rooms`
- `get-game-state`
- `countdown`
- `live-progress`
- `player-finished`

---

## 🔐 Authentication and Security

- JWT-based authentication
- Password hashing with bcrypt
- HTTP-only authentication cookies
- Protected frontend and backend routes
- Request validation
- Environment-based credential management
- SSL/TLS for cloud database connections

---

## 📦 Production Build

### Backend

```bash
cd server
npm run build
```

### Frontend

```bash
cd client
npm run build
```

---

## 🌟 Future Enhancements

- Tournament mode
- Advanced matchmaking
- Detailed race history
- Additional typing difficulties
- Advanced performance analytics
- Automated integration and load testing

---

## 👨‍💻 Maintainer

**Mohit Kumar**

- B.Tech Computer Science & Engineering
- Lovely Professional University
- 2026 Graduate
- Full-Stack Developer

GitHub: [Mohit-kumar123](https://github.com/Mohit-kumar123)

---

## 📄 License

The original project documentation identifies the MIT license. Existing contributor rights and applicable attribution requirements remain in effect. The corresponding license file should be confirmed before redistribution.

---

⭐ If you find this project interesting, consider starring the repository!
