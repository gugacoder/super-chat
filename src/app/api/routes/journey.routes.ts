/**
 * Journey Routes - API para o sistema de jornada de onboarding
 *
 * Endpoints:
 * - GET /config - Retorna configuração completa (enabled, steps enriquecidos)
 * - GET /doc/:filename - Retorna conteúdo de um arquivo .md
 * - GET /doc/:id/full - Retorna doc completo por ID
 * - GET /doc/:id/card - Retorna card por ID
 */

import { Router, Request, Response } from 'express';
import { journeyService } from '../services/journey.service.js';

const router = Router();

/**
 * GET /api/1/journey/config
 * Retorna configuração completa da jornada
 */
router.get('/config', async (_req: Request, res: Response) => {
  try {
    const config = await journeyService.getConfig();
    res.json(config);
  } catch (error) {
    console.error('Journey: Error getting config:', error);
    res.status(500).json({ error: 'Failed to get journey config' });
  }
});

/**
 * GET /api/1/journey/doc/:filename
 * Retorna conteúdo de um arquivo markdown
 * Ex: /doc/chat.md, /doc/chat.card.md
 */
router.get('/doc/:filename', async (req: Request, res: Response) => {
  try {
    const { filename } = req.params;

    if (!filename) {
      return res.status(400).json({ error: 'Missing required parameter: filename' });
    }

    const doc = await journeyService.getDoc(filename);
    res.json(doc);
  } catch (error) {
    console.error('Journey: Error getting doc:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.status(500).json({ error: 'Failed to get document' });
  }
});

/**
 * GET /api/1/journey/step/:id/doc
 * Retorna documento completo por step ID
 * Ex: /step/chat/doc -> chat.md
 */
router.get('/step/:id/doc', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Missing required parameter: id' });
    }

    const doc = await journeyService.getDocById(id);
    res.json(doc);
  } catch (error) {
    console.error('Journey: Error getting doc by ID:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      return res.status(404).json({ error: 'Document not found' });
    }
    res.status(500).json({ error: 'Failed to get document' });
  }
});

/**
 * GET /api/1/journey/step/:id/card
 * Retorna card por step ID
 * Ex: /step/chat/card -> chat.card.md
 */
router.get('/step/:id/card', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'Missing required parameter: id' });
    }

    const doc = await journeyService.getCardById(id);
    res.json(doc);
  } catch (error) {
    console.error('Journey: Error getting card by ID:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      return res.status(404).json({ error: 'Card not found' });
    }
    res.status(500).json({ error: 'Failed to get card' });
  }
});

export default router;
