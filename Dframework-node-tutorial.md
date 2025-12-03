# Dframework Node.js Backend Setup Tutorial

This tutorial will guide you through setting up a Node.js backend using the Dframework. This guide is designed for beginners who are new to Node.js development.

## Prerequisites

Before starting, make sure you have the following installed on your system:

### Node.js and Package Manager
- **Node.js** (version 14 or higher) - [Download from nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js) or **Yarn** package manager

To check if Node.js and npm are installed, open your terminal/command prompt and run:
```bash
node --version
npm --version
```

If you prefer using Yarn, you can install it globally:
```bash
npm install -g yarn
```

### Database Setup
- **Database**: You need to have a SQL Server database setup and ready to use
  - Ensure your database is running and accessible
  - Have the database backup (.bak file) ready for restoration if needed
  - Make note of your database credentials (username, password, server name, database name)
- **SQL Server Management Studio (SSMS)**: Required for database management and operations
  - [Download SSMS from Microsoft](https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms)
  - Use SSMS to restore your database from the .bak file if needed
  - Use SSMS to verify database connectivity and manage database objects

## Step-by-Step Setup

### Step 1: Create a New Project Directory

First, create a new folder for your project and navigate into it:

```bash
mkdir my-dframework-backend
cd my-dframework-backend
```

### Step 2: Initialize Your Project

You can use either npm or Yarn to initialize your project. Choose one of the following options:

#### Option A: Using Yarn (Recommended)
```bash
yarn init
```

#### Option B: Using npm
```bash
npm init
```

Both commands will prompt you to enter project details. Add project details.
This will create a `package.json` file in your project directory.

### Step 3: Add Dependencies

Now you need to add the required dependencies to your `package.json` file. Open the `package.json` file in your text editor and add the following dependencies section:

**Note:** These are the minimalistic dependencies we want to use the **@durlabh/dframework**.

```json
{
  "dependencies": {
    "@durlabh/dframework": "https://github.com/durlabhjain/dframework-node.git",
    "dayjs": "^1.11.13",
    "exceljs": "^4.4.0",
    "express": "^5.1.0",
    "file-stream-rotator": "^1.0.0",
    "form-data": "^4.0.4",
    "fs-extra": "^11.3.0",
    "got": "^14.6.1",
    "js2xmlparser": "^5.0.0",
    "mssql": "^12.0.0",
    "mysql2": "^3.15.3",
    "objects-to-csv": "^1.3.6",
    "pino": "^9.7.0",
    "pino-abstract-transport": "^2.0.0",
    "pino-multi-stream": "^6.0.0",
    "pino-pretty": "^13.0.0",
    "prompt": "1.3.0",
    "tough-cookie": "^5.1.2",
    "patch-package": "^8.0.1",
  }
}
```

**Note**: Replace the placeholder values (name, description, author) with your actual project information.

### Step 4: Install Dependencies

Since Dframework is not published on npm and needs to be installed from the Git repository, you have two options:

#### Option A: Install Dframework directly from Git

First, install Dframework directly from the Git repository:

```bash
npm install https://github.com/durlabhjain/dframework-node.git
```

Or if using Yarn:
```bash
yarn add https://github.com/durlabhjain/dframework-node.git
```

Then install the remaining dependencies:
```bash
npm install
```

Or with Yarn:
```bash
yarn install
```

#### Option B: Install all dependencies at once (Recommended)

After adding the dependencies to your `package.json` file (which includes the Git repository URL), install them using:

```bash
npm install
```

Or with Yarn:
```bash
yarn install
```

This command will:
- Download Dframework from the GitHub repository
- Download all other specified packages from npm
- Create a `node_modules` folder with all dependencies
- Generate a lock file (`yarn.lock` for Yarn or `package-lock.json` for npm)

### Step 5: Create Configuration File

Create a `config.json` file to configure your Dframework backend:

```json
{
    "http": {
        "port": 3001
    },
    "sql": {
        "user": "your_username",
        "password": "your_password", 
        "server": "localhost",
        "database": "your_database_name",
        "options": {
            "trustServerCertificate": true,
            "requestTimeout": 35000
        },
        "queryLogThreshold": 15000,
        "timeoutLogLevel": "slow"
    }
}
```

**Important**: Update the database configuration with your actual credentials.

### Step 6: Create Dframework Wrapper

Create a `Dframework.js` file in your project root to initialize and configure the framework:

```javascript
import Framework from '@durlabh/dframework/Framework';
import BusinessBaseObjectsRouter from '@durlabh/dframework/business/business-objects';
import appConfig from '@durlabh/dframework/appConfig';
import BusinessBase from '@durlabh/dframework/business/business-base';

const initFramework = async () => {
    const instance = new Framework({ clientOptions: {} });
    await instance.setSql(appConfig.sql);
    BusinessBase.businessObject = instance;
};

const addBaseRoutes = (router, controllers) => {
    new BusinessBaseObjectsRouter(router, controllers);
}

export { initFramework, addBaseRoutes, appConfig };
```

### Step 7: Create Backend Server with Dframework Integration

Create a `server.js` file in your project root and add the following code to integrate the Dframework with Express:

```javascript
import express from 'express';
import { initFramework, addBaseRoutes, appConfig} from './Dframework.js';
import controllers from './controllers/index.js';

// Create Express app
const app = express();
const port = appConfig.http.port || 3000;
const router = express.Router();

// initlialize framework and add base routes
await initFramework();
addBaseRoutes(router, controllers);

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// this is a temp/test changes to change the response format to comply with frameworks frontend and backend.
app.use((req, res, next) => {
  const originalJson = res.json;

  res.json = function (data) {
    const wrapped = {
      success: data.success || data.data?.success,
      ...data
    };

    return originalJson.call(this, wrapped);
  };

  next();
});

app.use((req, res, next) => {
  req.user = {};  // Placeholder for user authentication
  next();
})

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Dframework Backend API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

app.use('/api', router);

// Start server with error handling
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
```

### Step 8: Create Controllers

First, create the `controllers` directory and add the controller files:

#### Create `controllers/UserController.js`:

```javascript
import BusinessBase from "@durlabh/dframework/business/business-base";

class UserController extends BusinessBase {
    tableName = 'Users';
    keyField = 'UserId';
    standardTable = true;
}

export default UserController;
```

#### Create `controllers/index.js`:

```javascript
import UserController from "./UserController.js";

export default {
    User: UserController
}
```

### Step 9: Create Project Structure

Your project structure should look like this:

```
your-project/
├── server.js
├── Dframework.js
├── config.json
├── package.json
└── controllers/
    ├── index.js
    └── UserController.js
```

```

**Important**: Update the database configuration with your actual credentials.

### Step 10: Run Your Dframework Backend

Start your server by running:

```bash
npm start
```

Or directly with Node.js:

```bash
node server.js
```

You should see:
```
Server is running on port 3001
```

Your Dframework backend is now running and ready!

## API Endpoints

With the current setup, you'll have the following endpoints available:

### Base Route
- **GET** `/` - Welcome message and server status

### User API Routes (automatically generated by Dframework)
- **POST** `/api/User/list` - Get all users
  - **BODY** :
  ```
  { "limit": 0 }
  ```
- **GET** `/api/User/:id` - Get user by ID
- **PUT** `/api/User/:id` - Create/Update new user
  - **BODY**: 
  ```
  {
    "FirstName": "Manoj",
    "LastName": "Pandey",
    "Address":   "Delhi",
    "EmailId":  "manoj@mail.com",
    "PhoneNumber": 5456567
  }
  ```
- **DELETE** `/api/User/:id` - Delete user by ID

## Project Structure

Your final project structure should look like this:

```
your-project/
├── server.js              # Main server file
├── Dframework.js           # Framework initialization wrapper
├── config.json             # Configuration file
├── package.json            # Dependencies and scripts
├── controllers/            # Business logic controllers
│   ├── index.js           # Controller exports
│   └── UserController.js  # User entity controller
└── logs/                  # Auto-generated log files
    ├── error-*.json       # Error logs
    ├── log-*.json         # General logs
    └── slow-*.json        # Slow query logs
```

## Next Steps

1. **Database Setup**: Make sure your SQL Server database is running and accessible with the credentials in `config.json`
2. **Add More Controllers**: Create additional controllers for other entities in your application
3. **Customize Business Logic**: Add custom methods to your controllers for specific business requirements
4. **Authentication**: Implement proper user authentication middleware
5. **Validation**: Add input validation for your API endpoints

## Troubleshooting

- **Port already in use**: Change the port in `config.json` if 3001 is already occupied
- **Database connection issues**: Verify your database credentials and server accessibility
- **Module import errors**: Ensure all dependencies are installed with `npm install`

Your Dframework backend is now successfully set up and running!
