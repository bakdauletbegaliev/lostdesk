import {
    findItems,
    findItem,
    addItem,
    updateItem as updateStoredItem,
    removeItem
} from "../models/items.js";

export function listItems(req, res) {
    const search = req.query.search || "";

    if (typeof search !== "string") {
        return res.status(400).json({ message: "Invalid search" });
    }

    return res.status(200).json(findItems(search));
}

export function getItem(req, res) {
    const item = findItem(req.itemId);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json(item);
}

export function createItem(req, res) {
    const item = addItem(req.body);
    return res.status(201).json(item);
}

export function updateItem(req, res) {
    const item = updateStoredItem(req.itemId, req.body);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json(item);
}

export function deleteItem(req, res) {
    if (!removeItem(req.itemId)) {
        return res.status(404).json({ message: "Item not found" });
    }

    return res.status(204).end();
}