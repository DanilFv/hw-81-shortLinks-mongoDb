import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import linksRouter from './routes/links';

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

app.use("/links", linksRouter);

const run = async () => {
    await mongoose.connect('mongodb://localhost/links');

    app.listen(port, () => {
        console.log(`Server is running on port: ${port}`);
    });

    process.on('exit', () => {
       mongoose.disconnect();
    });
};

run().catch((err) => console.error(err));




