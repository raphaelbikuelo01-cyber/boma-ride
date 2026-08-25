import { apiRequest } from './client';

export type ApiHealth = {
  success: boolean;
  service: string;
  status: string;
  version: string;
};

export type ApiSettings = {
  ridesEnabled: boolean;
  paymentsEnabled: boolean;
  driverRegistrationEnabled: boolean;
  maintenanceMode: boolean;
  emergencyPhone: string;
};

export async function checkApiHealth() {
  return apiRequest<ApiHealth>('/health');
}

export async function getAdminSettings() {
  const response = await apiRequest<{
    success: boolean;
    settings: ApiSettings;
  }>('/api/admin/settings');

  return response.settings;
}
