import { Request, Response, NextFunction } from 'express';
import { ObjectId } from 'mongodb';

/**
 * Validate MongoDB ObjectId format
 */
export function validateObjectId(req: Request, res: Response, next: NextFunction): void {
  const { id } = req.params;

  if (id && !ObjectId.isValid(id)) {
    res.status(400).json({
      error: 'Invalid ObjectId format',
      status: 400,
      received: id
    });
    return;
  }

  next();
}
