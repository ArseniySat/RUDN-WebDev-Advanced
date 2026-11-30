import type { NextFunction, Request, Response } from "express";

export function validateToggleDone(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const value = req.body?.isDone;

    if (typeof value !== "boolean") {
        res.status(400).json({
            error: "isDone должен быть boolean (true или false)",
        });
        return;
    }

    next();
}
