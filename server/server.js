const express = require('express');
const http = require('http');
const helmet = require("helmet");
const cors = require('cors');
const { createServer } = require('http');

require('dotenv').config();

const app = express();
const server = createServer(app);


const menuRouter = require("./src/routes/menuRouter");
const ordersRouter = require("./src/routes/ordersRouter");
const paymentsRouter = require('./src/routes/paymentsRouter');

app.use(helmet());
app.use(cors());
app.use(express.json());

// routers
app.use('/api/menu', menuRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/payments', paymentsRouter);


// errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
