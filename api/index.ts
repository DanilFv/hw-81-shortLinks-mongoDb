import express, {json} from 'express';
import cors from 'cors';

const app = express();
const port = 8000;

app.use(cors());
app.use(json());

app.get('/', (req, res) => {
   res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});


