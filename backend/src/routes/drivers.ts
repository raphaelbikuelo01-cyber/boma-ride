import { Router } from 'express';
import { db } from '../database/db.js';

const router = Router();

router.post('/register', (req, res) => {
  const {
    userId,
    vehicleType,
    vehicleName,
    plateNumber,
  } = req.body;

  if (!userId || !vehicleType) {
    return res.status(400).json({
      success: false,
      message: 'userId et vehicleType sont obligatoires',
    });
  }

  if (!['moto', 'voiture'].includes(vehicleType)) {
    return res.status(400).json({
      success: false,
      message: 'Type de véhicule invalide',
    });
  }

  const user = db
    .prepare(`
      SELECT id, role
      FROM users
      WHERE id = ?
    `)
    .get(Number(userId)) as { id: number; role: string } | undefined;

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Utilisateur introuvable',
    });
  }

  if (user.role !== 'chauffeur') {
    return res.status(400).json({
      success: false,
      message: 'Cet utilisateur n’est pas un chauffeur',
    });
  }

  try {
    const result = db
      .prepare(`
        INSERT INTO drivers (
          user_id,
          vehicle_type,
          vehicle_name,
          plate_number
        )
        VALUES (?, ?, ?, ?)
      `)
      .run(
        Number(userId),
        vehicleType,
        vehicleName || null,
        plateNumber || null,
      );

    const driver = db
      .prepare(`
        SELECT
          d.id,
          d.user_id AS userId,
          u.name,
          u.phone,
          d.vehicle_type AS vehicleType,
          d.vehicle_name AS vehicleName,
          d.plate_number AS plateNumber,
          d.is_online AS isOnline,
          d.is_available AS isAvailable
        FROM drivers d
        JOIN users u ON u.id = d.user_id
        WHERE d.id = ?
      `)
      .get(Number(result.lastInsertRowid));

    return res.status(201).json({
      success: true,
      message: 'Chauffeur enregistré avec succès',
      driver,
    });
  } catch (error: any) {
    if (error?.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        success: false,
        message: 'Ce chauffeur est déjà enregistré',
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Impossible d’enregistrer le chauffeur',
    });
  }
});

router.get('/', (_req, res) => {
  const drivers = db
    .prepare(`
      SELECT
        d.id,
        d.user_id AS userId,
        u.name,
        u.phone,
        d.vehicle_type AS vehicleType,
        d.vehicle_name AS vehicleName,
        d.plate_number AS plateNumber,
        d.is_online AS isOnline,
        d.is_available AS isAvailable
      FROM drivers d
      JOIN users u ON u.id = d.user_id
      ORDER BY d.id DESC
    `)
    .all();

  return res.json({
    success: true,
    drivers,
  });
});

router.patch('/:id/status', (req, res) => {
  const { isOnline, isAvailable } = req.body;

  const driverId = Number(req.params.id);

  if (!Number.isInteger(driverId)) {
    return res.status(400).json({
      success: false,
      message: 'ID chauffeur invalide',
    });
  }

  const driver = db
    .prepare(`
      SELECT id
      FROM drivers
      WHERE id = ?
    `)
    .get(driverId);

  if (!driver) {
    return res.status(404).json({
      success: false,
      message: 'Chauffeur introuvable',
    });
  }

  db.prepare(`
    UPDATE drivers
    SET
      is_online = ?,
      is_available = ?
    WHERE id = ?
  `).run(
    isOnline ? 1 : 0,
    isOnline && isAvailable ? 1 : 0,
    driverId,
  );

  const updatedDriver = db
    .prepare(`
      SELECT
        id,
        user_id AS userId,
        vehicle_type AS vehicleType,
        is_online AS isOnline,
        is_available AS isAvailable
      FROM drivers
      WHERE id = ?
    `)
    .get(driverId);

  return res.json({
    success: true,
    message: 'Statut chauffeur mis à jour',
    driver: updatedDriver,
  });
});

export default router;
