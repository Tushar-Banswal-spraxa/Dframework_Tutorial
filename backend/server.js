import express from 'express';
import { initFramework, addBaseRoutes, appConfig} from './Dframework.js';
import controllers from './controllers/index.js';

const app = express();
const port = appConfig.http.port || 3000;
const router = express.Router();

await initFramework();
addBaseRoutes(router, controllers);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  req.user = {};
  next();
});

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

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Dframework Backend API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

app.use('/api', router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});