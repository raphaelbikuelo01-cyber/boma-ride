import { Router } from 'express';
import { db } from '../database/db.js';

const router = Router();

router.get('/', (_req, res) => {
  const rides = db
    .prepare(`
      SELECT
        id,
        client_id AS clientId,
        driver_id AS driverId,
        vehicle_type AS vehicleType,
        pickup,
        destination,
        status,
        created_at AS createdAt
      FROM rides
      ORDER BY id DESC
    `)
    .all();

  return res.json({
    success: true,
    rides,
    message: 'Service courses Boma Ride opérationnel',
  });
});

router.post('/', (req, res) => {
  const {
    clientId,
    vehicleType,
    pickup,
    destination,
  } = req.body;

  if (!clientId || !vehicleType || !pickup || !destination) {
    return res.status(400).json({
      success: false,
      message:
        'clientId, vehicleType, pickup et destination sont obligatoires',
    });
  }

  if (!['moto', 'voiture'].includes(vehicleType)) {
    return res.status(400).json({
      success: false,
      message: 'Type de véhicule invalide',
    });
  }

  const client = db
    .prepare(`
      SELECT id, role
      FROM users
      WHERE id = ?
    `)
    .get(Number(clientId)) as { id: number; role: string } | undefined;

  if (!client) {
    return res.status(404).json({
      success: false,
      message: 'Client introuvable',
    });
  }

  if (client.role !== 'client') {
    return res.status(400).json({
      success: false,
      message: 'Cet utilisateur n’est pas un client',
    });
  }

  const result = db
    .prepare(`
      INSERT INTO rides (
        client_id,
        vehicle_type,
        pickup,
        destination,
        status
      )
      VALUES (?, ?, ?, ?, 'requested')
    `)
    .run(
      Number(clientId),
      vehicleType,
      pickup.trim(),
      destination.trim(),
    );

  const ride = db
    .prepare(`
      SELECT
        id,
        client_id AS clientId,
        driver_id AS driverId,
        vehicle_type AS vehicleType,
        pickup,
        destination,
        status,
        created_at AS createdAt
      FROM rides
      WHERE id = ?
    `)
    .get(Number(result.lastInsertRowid));

  return res.status(201).json({
    success: true,
    message: 'Demande de course créée avec succès',
    ride,
  });
});

router.post('/:id/accept', (req, res) => {
  const rideId = Number(req.params.id);
  const driverId = Number(req.body.driverId);

  if (!Number.isInteger(rideId) || !Number.isInteger(driverId)) {
    return res.status(400).json({
      success: false,
      message: 'ID de course ou chauffeur invalide',
    });
  }

  const driver = db
    .prepare(`
      SELECT id, user_id AS userId, vehicle_type AS vehicleType,
             is_online AS isOnline, is_available AS isAvailable
      FROM drivers
      WHERE id = ?
    `)
    .get(driverId) as any;

  if (!driver) {
    return res.status(404).json({
      success: false,
      message: 'Chauffeur introuvable',
    });
  }

  if (!driver.isOnline || !driver.isAvailable) {
    return res.status(400).json({
      success: false,
      message: 'Le chauffeur n’est pas disponible',
    });
  }

  const ride = db
    .prepare(`
      SELECT id, vehicle_type AS vehicleType, status
      FROM rides
      WHERE id = ?
    `)
    .get(rideId) as any;

  if (!ride) {
    return res.status(404).json({
      success: false,
      message: 'Course introuvable',
    });
  }

  if (ride.status !== 'requested') {
    return res.status(409).json({
      success: false,
      message: 'Cette course n’est plus disponible',
    });
  }

  if (ride.vehicleType !== driver.vehicleType) {
    return res.status(400).json({
      success: false,
      message: 'Le type de véhicule ne correspond pas',
    });
  }

  db.prepare(`
    UPDATE rides
    SET driver_id = ?, status = 'accepted'
    WHERE id = ? AND status = 'requested'
  `).run(driverId, rideId);

  db.prepare(`
    UPDATE drivers
    SET is_available = 0
    WHERE id = ?
  `).run(driverId);

  const updatedRide = db
    .prepare(`
      SELECT
        id,
        client_id AS clientId,
        driver_id AS driverId,
        vehicle_type AS vehicleType,
        pickup,
        destination,
        status,
        created_at AS createdAt
      FROM rides
      WHERE id = ?
    `)
    .get(rideId);

  return res.json({
    success: true,
    message: 'Course acceptée avec succès',
    ride: updatedRide,
  });
});

export default router;
