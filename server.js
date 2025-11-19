import express from 'express'
import dotenv from 'dotenv/config'
import { dbConnect } from './src/config/dbConnect.js';
import userRoute from './src/router/userRouter.js';
import noteRoute from './src/router/noteRoute.js';

const app = express()
const port = process.env.PORT;

app.use(express.json());

app.use('/',userRoute);
app.use('/',noteRoute)

dbConnect()

app.listen(port, () => {
    console.log(`welcome my ${port}`);

})

