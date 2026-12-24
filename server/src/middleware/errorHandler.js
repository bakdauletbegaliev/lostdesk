export function notFound(req, res) {
    return res.status(404).json({
        message: "Route not found"
    });
}

export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    console.error(err);

    return res.status(500).json({
        message: "Internal server error"
    });
}