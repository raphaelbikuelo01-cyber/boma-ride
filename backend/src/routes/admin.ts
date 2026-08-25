import { Router } from 'express';

const router = Router();

router.get('/settings', (_req, res) => {
  res.json({
    success: true,
    settings: {
      ridesEnabled: true,
      paymentsEnabled: true,
      driverRegistrationEnabled: true,
      maintenanceMode: false,
      emergencyPhone: '0894590792',
    },
  });
});

export default router;
