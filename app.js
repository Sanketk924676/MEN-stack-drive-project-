
const express = require('express');
const app = express();
const userRouter = require('./routes/user.routes')
const PORT = 4000;
const dotenv = require('dotenv');
dotenv.config();
const connectToDB = require('./config/db');
connectToDB();
const cookieParser = require('cookie-parser');
const indexRouter = require('./routes/index.routes')

app.set('view engine','ejs');
app.use(cookieParser());
// <<< ADD THESE BEFORE app.use('/user', userRouter);
app.use(express.json()); // parse JSON bodies (fetch/axios)
app.use(express.urlencoded({ extended: true })); // parse form submissions
app.use('/',indexRouter);

app.use('/user',userRouter);

app.listen(PORT, () => {
  console.log('Server is running');
});
