# 🎵 SoundCloud Explorer Monorepo

A modern monorepo built with **Domain-Driven Design (DDD)** principles, featuring a Svelte frontend and Node.js/Express backend that integrates with the SoundCloud API to explore users, albums, and latest uploads.

## 🏗️ Architecture Overview

This project follows **Domain-Driven Design (DDD)** principles with a clean, layered architecture:

```
soundcloud-monorepo/
├── app/                    # 🎨 Svelte Frontend Application
│   ├── src/
│   │   ├── pages/         # Route components
│   │   ├── components/    # Reusable UI components
│   │   └── test/          # Frontend tests
│   └── package.json
├── node-api/              # 🚀 Node.js/Express Backend API
│   ├── src/
│   │   ├── domain/        # 🧠 Domain Layer (DDD Core)
│   │   │   ├── entities/  # Business entities
│   │   │   ├── repositories/ # Data access interfaces
│   │   │   └── services/  # Domain services
│   │   ├── infrastructure/ # 🔌 Infrastructure Layer
│   │   │   └── repositories/ # External API implementations
│   │   ├── application/   # 📱 Application Layer
│   │   │   └── services/  # Application services
│   │   ├── interfaces/    # 🌐 Interface Layer
│   │   │   ├── controllers/ # HTTP controllers
│   │   │   ├── routes/    # Express routes
│   │   │   └── middleware/ # Express middleware
│   │   └── index.js       # Application entry point
│   └── package.json
└── package.json           # Root monorepo configuration
```

## ✨ Features

### 🎯 Core Functionality
- **User Profile Exploration**: View detailed user profiles with statistics
- **Latest Uploads**: Browse recent tracks from any SoundCloud user
- **Album/Playlist Support**: Explore complete albums and playlists
- **Advanced Search**: Search across tracks, users, and albums
- **Real-time Data**: Live integration with SoundCloud API

### 🎨 Frontend Features
- **Modern Svelte UI**: Built with Svelte 4 and Vite
- **Responsive Design**: Mobile-first, responsive layout
- **Beautiful Animations**: Smooth transitions and hover effects
- **TypeScript Support**: Full type safety and IntelliSense
- **Component Testing**: Comprehensive test coverage with Vitest

### 🚀 Backend Features
- **DDD Architecture**: Clean separation of concerns
- **Domain Entities**: Rich business objects with validation
- **Repository Pattern**: Abstracted data access layer
- **Comprehensive Testing**: Jest tests with 80%+ coverage
- **API Rate Limiting**: Built-in protection against abuse
- **Error Handling**: Robust error handling and logging

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 8.0.0

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd soundcloud-monorepo
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   cp node-api/env.example node-api/.env
   # Edit node-api/.env with your SoundCloud API credentials
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```

### Environment Variables

Create a `.env` file in the `node-api` directory:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# SoundCloud API Configuration
SOUNDCLOUD_CLIENT_ID=your_soundcloud_client_id_here
SOUNDCLOUD_CLIENT_SECRET=your_soundcloud_client_secret_here

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

## 🧪 Testing

### Backend Testing
```bash
# Run all tests
npm run test:api

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Run tests for CI
npm run test:ci
```

### Frontend Testing
```bash
# Run all tests
npm run test:app

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📚 API Documentation

### Endpoints

#### User Management
- `GET /api/soundcloud/user/:username` - Get user profile
- `GET /api/soundcloud/user/:username/uploads` - Get user uploads

#### Album/Playlist Management
- `GET /api/soundcloud/album/:albumId` - Get album tracks
- `GET /api/soundcloud/playlist/:playlistId` - Get playlist info

#### Search
- `GET /api/soundcloud/search?q=query&type=tracks` - Search content

#### Health Check
- `GET /health` - API health status

### Response Format
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 100
  }
}
```

## 🏗️ Development

### Project Structure

#### Domain Layer (`node-api/src/domain/`)
- **Entities**: Core business objects (Track, User, Playlist)
- **Repositories**: Data access interfaces
- **Services**: Domain business logic

#### Application Layer (`node-api/src/application/`)
- **Services**: Application orchestration
- **DTOs**: Data transfer objects
- **Use Cases**: Business use case implementations

#### Infrastructure Layer (`node-api/src/infrastructure/`)
- **Repositories**: External API implementations
- **External Services**: Third-party service integrations
- **Data Sources**: Database connections, file systems

#### Interface Layer (`node-api/src/interfaces/`)
- **Controllers**: HTTP request handlers
- **Routes**: Express route definitions
- **Middleware**: Request/response processing

### Adding New Features

1. **Define Domain Entity** in `domain/entities/`
2. **Create Repository Interface** in `domain/repositories/`
3. **Implement Repository** in `infrastructure/repositories/`
4. **Add Application Service** in `application/services/`
5. **Create Controller** in `interfaces/controllers/`
6. **Add Routes** in `interfaces/routes/`
7. **Write Tests** for all layers

### Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Type checking (frontend)
npm run check

# Build all packages
npm run build
```

## 🚀 Deployment

### Production Build
```bash
# Build all packages
npm run build

# Start production server
npm run start
```

### Docker Support
```bash
# Build Docker image
docker build -t soundcloud-explorer .

# Run container
docker run -p 3001:3001 soundcloud-explorer
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow DDD principles
- Write comprehensive tests (80%+ coverage)
- Use meaningful commit messages
- Follow the existing code style
- Add JSDoc comments for public methods

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- SoundCloud for providing the public API
- Svelte team for the amazing framework
- Express.js community for the robust web framework
- Domain-Driven Design community for architectural guidance

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the documentation
- Review the test examples

---

**Happy coding! 🎵✨**
