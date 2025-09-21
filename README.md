# Monolithic Fullstack Application

This project is a monolithic fullstack application that combines an Express backend with a React frontend. It is designed to provide a seamless experience for both development and deployment, utilizing Docker for containerization.

## Project Structure

```
monolith-fullstack-app
├── client                # React frontend application
│   ├── package.json      # Frontend dependencies and scripts
│   ├── public
│   │   └── index.html    # Main HTML file for the React app
│   └── src
│       ├── index.tsx     # Entry point for the React application
│       ├── App.tsx       # Main App component with routing
│       ├── routes        # Contains route components
│       │   ├── Home.tsx
│       │   ├── Login.tsx
│       │   └── Dashboard.tsx
│       ├── components     # Reusable components
│       │   └── ProtectedRoute.tsx
│       ├── services       # API service for backend interaction
│       │   └── api.ts
│       └── auth          # Authentication context
│           └── AuthProvider.tsx
├── server                # Express backend application
│   ├── package.json      # Backend dependencies and scripts
│   ├── tsconfig.json     # TypeScript configuration
│   └── src
│       ├── index.ts      # Entry point for the Express application
│       ├── app.ts        # Middleware and route setup
│       ├── routes        # API and authentication routes
│       │   ├── api.ts
│       │   └── auth.ts
│       ├── controllers    # Controllers for handling requests
│       │   └── sampleController.ts
│       ├── middleware      # Middleware functions
│       │   └── authMiddleware.ts
│       ├── db            # Database connection and migrations
│       │   ├── index.ts
│       │   └── migrations
│       │       └── sample.sql
│       └── types         # Type definitions
│           └── express.d.ts
├── Dockerfile            # Dockerfile for building the application image
├── .dockerignore         # Files to ignore in Docker build
├── .env.example          # Example environment variables
├── README.md             # Project documentation
└── LICENSE               # Licensing information
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Docker (v20 or higher)
- SQL Server (for local development)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd monolith-fullstack-app
   ```

2. Install dependencies for the server:

   ```
   cd server
   npm install
   ```

3. Install dependencies for the client:

   ```
   cd ../client
   npm install
   ```

### Running the Application

To run the application locally, you can use Docker:

1. Build the Docker image:

   ```
   docker build -t monolith-fullstack-app .
   ```

2. Run the Docker container:

   ```
   docker run -p 3000:3000 -p 5000:5000 monolith-fullstack-app
   ```

The React application will be available at `http://localhost:3000` and the Express API at `http://localhost:5000`.

### Usage

- Access the home page at `/`.
- Use the login route at `/login` to authenticate.
- Access the protected dashboard at `/dashboard` (requires authentication).

### Environment Variables

Create a `.env` file in the root directory based on the `.env.example` file to configure your environment variables.

### License

This project is licensed under the MIT License. See the LICENSE file for more details.