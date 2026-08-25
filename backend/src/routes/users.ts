import { Router } from 'express';
import { db } from '../database/db.js';

const router = Router();

router.get('/', (_req, res) => {
  const users = db
    .prepare(`
      SELECT
        id,
        name,
        phone,
        role,
        created_at AS createdAt
      FROM users
      ORDER BY id DESC
    `)
    .all();

  return res.json({
    success: true,
    users,
    message: 'Service utilisateurs Boma Ride opérationnel',
  });
});

router.post('/', (req, res) => {
  const { name, phone, role } = req.body;

  if (!name || !phone || !role) {
    return res.status(400).json({
      success: false,
      message: 'Nom, téléphone et rôle sont obligatoires',
    });
  }

  if (!['client', 'chauffeur', 'admin'].includes(role)) {
    return res.status(400).json({
      success: false,
      message: 'Rôle invalide',
    });
  }

  try {
    const result = db
      .prepare(`
        INSERT INTO users (name, phone, role)
        VALUES (?, ?, ?)
      `)
      .run(name.trim(), phone.trim(), role);

    const user = db
      .prepare(`
        SELECT
          id,
          name,
          phone,
          role,
          created_at AS createdAt
        FROM users
        WHERE id = ?
      `)
      .get(Number(result.lastInsertRowid));

    return res.status(201).json({
      success: true,
      message: 'Utilisateur enregistré avec succès',
      user,
    });
  } catch (error: any) {
    if (error?.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        success: false,
        message: 'Ce numéro de téléphone est déjà enregistré',
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Impossible d’enregistrer l’utilisateur',
    });
  }
});

export default router;
