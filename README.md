# React Redux Frontend

A simplified React application built with Redux Toolkit, TypeScript, and Material-UI for managing data items.

## Features

- **Dashboard**: Overview of data items with statistics
- **Data Management**: CRUD operations for data items
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean Material-UI interface
- **State Management**: Redux Toolkit with async thunks
- **Type Safety**: Full TypeScript support
- **Unit Tests**: Basic test coverage for components

## Tech Stack

- React 18
- Redux Toolkit
- TypeScript
- Material-UI (MUI)
- React Router
- Fetch API for HTTP requests

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn
- Backend API running on port 8080

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the backend (if not already running):

   ```bash
   java -jar test-0.0.1-SNAPSHOT.jar
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout/         # Layout components
├── pages/              # Page components
│   └── __tests__/      # Page component tests
├── store/              # Redux store configuration
│   └── slices/         # Redux slices
├── services/           # API services
│   └── __tests__/      # API service tests
└── setupTests.ts       # Test configuration
```

## API Integration

The application expects a backend API running on `http://localhost:8080` with the following endpoints:

- `GET /api/items` - Fetch all items
- `GET /api/items/:id` - Fetch single item
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

## Testing

Run the test suite:

```bash
npm test
```

The project includes basic unit tests for:

- Dashboard component
- DataList component
- DataForm component
- API service

## Key Simplifications

- Removed RTK Query in favor of simple fetch calls
- Removed modal confirmations (using browser confirm)
- Integrated Material-UI for consistent styling
- Simplified Redux state management
- Added basic unit test coverage

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
