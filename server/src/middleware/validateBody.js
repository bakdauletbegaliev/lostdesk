export function validateBody(req, res, next) {
    const fields = ["title", "place", "type", "contact"];
    const data = {};

    for (const field of fields) {
        const value = req.body?.[field];

        if (typeof value !== "string" || !value.trim()) {
            return res.status(400).json({
                message: `Invalid or missing field: ${field}`
            });
        }

        data[field] = value.trim();
    }

    if (!["lost", "found"].includes(data.type)) {
        return res.status(400).json({
            message: "Type must be lost or found"
        });
    }

    req.body = data;
    next();
}