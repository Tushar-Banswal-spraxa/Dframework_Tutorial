import express from 'express';
import session from 'express-session';
import { initFramework, addBaseRoutes, appConfig } from './Dframework.js';
import controllers from './controllers/index.js';
import AuthController from './controllers/AuthController.js';

const app = express();
const port = appConfig.http.port || 3000;
const router = express.Router();

await initFramework();
addBaseRoutes(router, controllers);
const authController = new AuthController();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

app.use((req, res, next) => {
  req.user = req.session?.user || {};
  next();
});

// this is a temp/test changes to change the response format to comply with frameworks frontend and backend.
app.use((req, res, next) => {
  const originalJson = res.json;

  res.json = function (data) {
    const wrapped = {
      success: data.success || data.data?.success,
      message: data.message || data.data?.message,
      err: data.err || data.data?.err,
      ...data
    };

    return originalJson.call(this, wrapped);
  };

  next();
});

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Dframework Backend API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

// Mount auth router first (more specific path takes precedence)
app.use('/api/auth', authController.getRouter());

// Generic API routes for business objects
app.use('/api', router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});