import { Application, Request, Response } from "express";
import express from 'express';

const app: Application = express();
const PORT: number = 3000;

app.get("/", (req: Request, res: Response) => {
   res.send("Welcome to Express & TypeScript Server!");
});

app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
