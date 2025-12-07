import express from 'express';
import routes from './routes/index.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();
app.use(express.json());

// health check
app.get('/', (req, res) => {
    res.json({massage: "Hello World", subject: "Manajemen Basis Data"
    });
});

//routes
app.use('/api', routes);

//error handler
app.use(errorHandler);

export default app;
