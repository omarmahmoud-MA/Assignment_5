import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    return res.json({
        message: "Product Route Works"
    });
});

export default router;