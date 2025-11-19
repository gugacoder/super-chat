import { Router, Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import { getMockDatabase, isValidCollection } from '../config/mockDatabase.js';
import { validateObjectId } from '../middleware/validation.js';

const router = Router();

/**
 * GET /api/collections/:collection
 * List all documents from a collection (with pagination and search)
 */
router.get('/:collection', async (req: Request, res: Response) => {
  try {
    const { collection } = req.params;

    if (!isValidCollection(collection)) {
      res.status(404).json({ error: 'Collection not found', collection });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const search = req.query.search as string || '';

    const db = await getMockDatabase();
    const skip = (page - 1) * limit;

    let query: any = {};

    // Simple text search across common fields if search param provided
    if (search) {
      query = {
        $or: [
          { nome: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { telefone: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const [data, total] = await Promise.all([
      db.collection(collection).find(query).skip(skip).limit(limit).toArray(),
      db.collection(collection).countDocuments(query)
    ]);

    res.json({
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error listing collection:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/collections/:collection/:id
 * Get single document by ID
 */
router.get('/:collection/:id', validateObjectId, async (req: Request, res: Response) => {
  try {
    const { collection, id } = req.params;

    if (!isValidCollection(collection)) {
      res.status(404).json({ error: 'Collection not found', collection });
      return;
    }

    const db = await getMockDatabase();
    const doc = await db.collection(collection).findOne({ _id: new ObjectId(id) });

    if (!doc) {
      res.status(404).json({ error: 'Document not found', id });
      return;
    }

    res.json(doc);
  } catch (error) {
    console.error('Error getting document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * POST /api/collections/:collection
 * Create new document
 */
router.post('/:collection', async (req: Request, res: Response) => {
  try {
    const { collection } = req.params;

    if (!isValidCollection(collection)) {
      res.status(404).json({ error: 'Collection not found', collection });
      return;
    }

    const data = req.body;

    // Add timestamps
    const now = new Date().toISOString();
    const docToInsert = {
      ...data,
      created_at: data.created_at || now,
      updated_at: data.updated_at || now
    };

    const db = await getMockDatabase();
    const result = await db.collection(collection).insertOne(docToInsert);

    const newDoc = await db.collection(collection).findOne({ _id: result.insertedId });

    res.status(201).json(newDoc);
  } catch (error) {
    console.error('Error creating document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * PUT /api/collections/:collection/:id
 * Update document by ID
 */
router.put('/:collection/:id', validateObjectId, async (req: Request, res: Response) => {
  try {
    const { collection, id } = req.params;

    if (!isValidCollection(collection)) {
      res.status(404).json({ error: 'Collection not found', collection });
      return;
    }

    const data = req.body;

    // Remove _id from update data if present
    const { _id, ...updateData } = data;

    // Update timestamp
    updateData.updated_at = new Date().toISOString();

    const db = await getMockDatabase();
    const result = await db.collection(collection).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result) {
      res.status(404).json({ error: 'Document not found', id });
      return;
    }

    res.json(result);
  } catch (error) {
    console.error('Error updating document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * DELETE /api/collections/:collection/:id
 * Delete document by ID
 */
router.delete('/:collection/:id', validateObjectId, async (req: Request, res: Response) => {
  try {
    const { collection, id } = req.params;

    if (!isValidCollection(collection)) {
      res.status(404).json({ error: 'Collection not found', collection });
      return;
    }

    const db = await getMockDatabase();
    const result = await db.collection(collection).deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      res.status(404).json({ error: 'Document not found', id });
      return;
    }

    res.json({ deleted: true, id });
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
