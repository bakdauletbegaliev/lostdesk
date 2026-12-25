import { Router } from "express";

import {
    listItems,
    getItem,
    createItem,
    updateItem,
    deleteItem
} from "../controllers/items.js";

import { validateId } from "../middleware/validateId.js";
import { validateBody } from "../middleware/validateBody.js";

const router = Router();

router.get("/", listItems);
router.get("/:id", validateId, getItem);
router.post("/", validateBody, createItem);
router.put("/:id", validateId, validateBody, updateItem);
router.delete("/:id", validateId, deleteItem);

export default router;