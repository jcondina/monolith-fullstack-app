import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import apiRoutes from './routes/api.ts';
import authRoutes from './routes/auth.ts';

const appDir = (typeof __dirname !== 'undefined') ? __dirname : path.dirname(process.argv[1] || process.cwd());

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api', apiRoutes);
app.use('/auth', authRoutes);

// Serve React client (if built)
const clientBuildPath = path.resolve(appDir, '../../client/build');
  app.use(express.static(clientBuildPath));

  // All other GET requests not handled by API return React app
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });


// error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

export default app;