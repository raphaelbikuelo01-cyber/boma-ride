import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

export default function AdminScreen() {
  const [ridesEnabled, setRidesEnabled] = useState(true);
  const [paymentsEnabled, setPaymentsEnabled] = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [driverRegistration, setDriverRegistration] = useState(true);

  const emergency = () => {
    Alert.alert(
      'Paramètres d’urgence',
      'Numéro d’urgence Boma Ride : 0894590792'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>Boma Ride</Text>

        <Text style={styles.title}>Administration</Text>
        <Text style={styles.subtitle}>
          Gestion centrale de Boma Ride
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Clients</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Chauffeurs</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Services</Text>

        <SettingRow
          title="Courses"
          description="Autoriser les nouvelles demandes"
          value={ridesEnabled}
          onValueChange={setRidesEnabled}
        />

        <SettingRow
          title="Paiement mobile"
          description="Activer les paiements"
          value={paymentsEnabled}
          onValueChange={setPaymentsEnabled}
        />

        <SettingRow
          title="Inscription chauffeur"
          description="Autoriser les nouveaux chauffeurs"
          value={driverRegistration}
          onValueChange={setDriverRegistration}
        />

        <Text style={styles.sectionTitle}>Mode urgence</Text>

        <View style={styles.emergencyCard}>
          <Text style={styles.emergencyTitle}>
            🚨 Numéro d'urgence
          </Text>

          <Text style={styles.phone}>0894590792</Text>

          <Pressable
            style={styles.emergencyButton}
            onPress={emergency}
          >
            <Text style={styles.emergencyButtonText}>
              Gérer les paramètres d'urgence
            </Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Maintenance</Text>

        <SettingRow
          title="Mode maintenance"
          description="Bloquer temporairement les services"
          value={maintenance}
          onValueChange={setMaintenance}
          danger
        />

        <Text style={styles.sectionTitle}>Gestion</Text>

        <AdminButton
          title="👤 Gérer les clients"
          onPress={() => Alert.alert('Clients', 'Gestion des clients')}
        />

        <AdminButton
          title="🏍️🚗 Gérer les chauffeurs"
          onPress={() =>
            Alert.alert('Chauffeurs', 'Gestion moto et voiture')
          }
        />

        <AdminButton
          title="🚕 Gérer les courses"
          onPress={() => Alert.alert('Courses', 'Gestion des courses')}
        />

        <AdminButton
          title="💳 Configuration des paiements"
          onPress={() =>
            Alert.alert(
              'Paiements',
              'La connexion au prestataire de paiement sera ajoutée au backend.'
            )
          }
        />

        <AdminButton
          title="⚙️ Paramètres système"
          onPress={() =>
            Alert.alert('Paramètres', 'Configuration générale')
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow({
  title,
  description,
  value,
  onValueChange,
  danger = false,
}: {
  title: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  danger?: boolean;
}) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={[styles.settingTitle, danger && styles.dangerText]}>
          {title}
        </Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#CBD5E1', true: danger ? '#DC2626' : '#1688F5' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

function AdminButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.adminButton} onPress={onPress}>
      <Text style={styles.adminButtonText}>{title}</Text>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  container: {
    padding: 24,
    paddingBottom: 50,
  },
  brand: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1688F5',
  },
  title: {
    marginTop: 10,
    fontSize: 30,
    fontWeight: '900',
    color: '#071A33',
  },
  subtitle: {
    marginTop: 6,
    color: '#64748B',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1688F5',
  },
  statLabel: {
    marginTop: 4,
    color: '#64748B',
    fontSize: 12,
  },
  sectionTitle: {
    marginTop: 25,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: '900',
    color: '#071A33',
  },
  settingRow: {
    minHeight: 72,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  settingText: {
    flex: 1,
    paddingRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#071A33',
  },
  settingDescription: {
    marginTop: 4,
    color: '#64748B',
    fontSize: 13,
  },
  dangerText: {
    color: '#DC2626',
  },
  emergencyCard: {
    backgroundColor: '#071A33',
    borderRadius: 18,
    padding: 20,
  },
  emergencyTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  phone: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    marginTop: 10,
  },
  emergencyButton: {
    marginTop: 16,
    backgroundColor: '#DC2626',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  adminButton: {
    backgroundColor: '#FFFFFF',
    minHeight: 58,
    borderRadius: 15,
    paddingHorizontal: 17,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  adminButtonText: {
    color: '#071A33',
    fontSize: 15,
    fontWeight: '800',
  },
  arrow: {
    fontSize: 28,
    color: '#1688F5',
  },
});
