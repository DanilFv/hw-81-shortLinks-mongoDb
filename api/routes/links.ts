import express, {NextFunction, Request, Response} from 'express';
import Link from '../models/Links';

const linksRouter = express.Router();

linksRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
    const { url } = req.body;

    const symbols = 'vMkWzLpQxRjTfHnByAsDcEuGiOqZaSdXcFvGbHnJmKlOpIuYtReWqA'

    const generator = (symbolLength: number = 7) => {
        let result: string = '';

        for (let i = 0; i < symbolLength; i++) {
            const randomIndex = Math.floor(Math.random() * symbols.length);
            result += symbols[randomIndex];
        }

        return result;
    };

    try {
        let shortUrl;
        let exist = true;

        while (exist) {
            shortUrl = generator(7);

            const link = await Link.findOne({ shortUrl: shortUrl });

            if (!link) {
                exist = false;
            }
        }

        const newLink = new Link({
            shortUrl,
            originalUrl: url
        }) ;

        await newLink.save();

        res.send(newLink);

    } catch (e) {
        next(e);
    }
});

linksRouter.get("/:shortUrl", async (req, res, next) => {
  const { shortUrl } = req.params;

  const link = await Link.findOne({ shortUrl });

  if (!link) {
    return res.status(404).send({ error: "Link not found" });
  }

  res.status(301).redirect(link.originalUrl);
});


export default linksRouter;