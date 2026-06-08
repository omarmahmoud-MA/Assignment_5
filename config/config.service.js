import dotenv from "dotenv";

dotenv.config({
    path: `./config/.env.${process.env.NODE_ENV}`
});

export const port = process.env.PORT;
export const NODE_ENV = process.env.NODE_ENV;