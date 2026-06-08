import { db } from "../../DB/connection.db.js";

export const getProducts = async () => {

    const [rows] = await db.execute(
        "SELECT * FROM Products"
    );

    return rows;
};