import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ChauffeurScreen() {
  const [vehicle, setVehicle] = useState<'moto' | 'voiture'>('moto');
  const [online, setOnline] = useState(false);

  const toggleOnline = () => {
    setOnline(!online);

    Alert.alert(
      'Boma Ride',
      !online
        ? 'Vous êtes maintenant en ligne.'
        : 'Vous êtes maintenant hors ligne.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>Boma Ride</Text>

        <Text style={styles.title}>Espace Chauffeur</Text>
        <Text style={styles.subtitle}>
          Gérez vos courses et votre disponibilité.
        </Text>

        <View style={styles.statusCard}>
          <View>
            <Text style={styles.statusLabel}>Statut</Text>
            <Text style={styles.statusValue}>
              {online ? '🟢 En ligne' : '⚪ Hors ligne'}
            </Text>
          </View>

          <Pressable
            style={[styles.statusButton, online && styles.offlineButton]}
            onPress={toggleOnline}
          >
            <Text style={styles.statusButtonText}>
              {online ? 'Hors ligne' : 'Me connecter'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Mon véhicule</Text>

        <View style={styles.vehicleRow}>
          <Pressable
            style={[
              styles.vehicleButton,
              vehicle === 'moto' && styles.selectedVehicle,
            ]}
            onPress={() => setVehicle('moto')}
          >
            <Text style={styles.emoji}>🏍️</Text>
            <Text style={styles.vehicleName}>Moto</Text>
          </Pressable>

          <Pressable
            style={[
              styles.vehicleButton,
              vehicle === 'voiture' && styles.selectedVehicle,
            ]}
            onPress={() => setVehicle('voiture')}
          >
            <Text style={styles.emoji}>🚗</Text>
            <Text style={styles.vehicleName}>Voiture</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Courses</Text>
          <Text style={styles.bigNumber}>0</Text>
          <Text style={styles.muted}>
            Les nouvelles courses apparaîtront ici.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.smallCard}>
            <Text style={styles.smallTitle}>Aujourd'hui</Text>
            <Text style={styles.amount}>0 FC</Text>
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.smallTitle}>Courses</Text>
            <Text style={styles.amount}>0</Text>
          </View>
        </View>

        <Pressable
          style={styles.profileButton}
          onPress={() =>
            Alert.alert(
              'Profil chauffeur',
              `Véhicule actuel : ${
                vehicle === 'moto' ? 'Moto' : 'Voiture'
              }`
            )
          }
        >
          <Text style={styles.profileText}>👤 Mon profil</Text>
        </Pressable>

        <Pressable
          style={styles.emergencyButton}
          onPress={() =>
            Alert.alert('Urgence', 'Contact : 0894590792')
          }
        >
          <Text style={styles.emergencyText}>🚨 Assistance / Urgence</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  brand: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1688F5',
    marginBottom: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#071A33',
  },
  subtitle: {
    marginTop: 7,
    color: '#64748B',
    marginBottom: 24,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLabel: {
    color: '#64748B',
    fontSize: 13,
  },
  statusValue: {
    marginTop: 5,
    color: '#071A33',
    fontSize: 18,
    fontWeight: '900',
  },
  statusButton: {
    backgroundColor: '#1688F5',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  offlineButton: {
    backgroundColor: '#071A33',
  },
  statusButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 10,
    fontSize: 17,
    fontWeight: '900',
    color: '#071A33',
  },
  vehicleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  vehicleButton: {
    flex: 1,
    height: 105,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D8E2EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedVehicle: {
    borderColor: '#1688F5',
    borderWidth: 2,
    backgroundColor: '#EAF4FF',
  },
  emoji: {
    fontSize: 34,
  },
  vehicleName: {
    marginTop: 5,
    fontWeight: '900',
    color: '#071A33',
  },
  card: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#071A33',
  },
  bigNumber: {
    marginTop: 8,
    fontSize: 36,
    fontWeight: '900',
    color: '#1688F5',
  },
  muted: {
    color: '#64748B',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  smallCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
  },
  smallTitle: {
    color: '#64748B',
  },
  amount: {
    marginTop: 7,
    fontSize: 19,
    fontWeight: '900',
    color: '#071A33',
  },
  profileButton: {
    marginTop: 18,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#1688F5',
    alignItems: 'center',
  },
  profileText: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  emergencyButton: {
    marginTop: 12,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#071A33',
    alignItems: 'center',
  },
  emergencyText: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
});
