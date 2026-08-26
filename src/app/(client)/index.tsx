import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const API_URL = 'https://boma-ride-2.runsite.app';

export default function ClientScreen() {
  const [vehicle, setVehicle] = useState<'moto' | 'voiture'>('moto');
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [loading, setLoading] = useState(false);
  const [ride, setRide] = useState<any>(null);

  const requestRide = async () => {
    if (!departure.trim() || !destination.trim()) {
      Alert.alert(
        'Informations manquantes',
        'Indiquez le lieu de départ et la destination.'
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/rides`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientId: 1,
          vehicleType: vehicle,
          pickup: departure.trim(),
          destination: destination.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Impossible de créer la course.');
      }

      setRide(data.ride);

      Alert.alert(
        'Course demandée ✅',
        `Votre course #${data.ride.id} a été créée.\n\nStatut : ${data.ride.status}`
      );
    } catch (error) {
      console.error(error);

      Alert.alert(
        'Connexion impossible',
        'Le serveur Boma Ride ne répond pas. Vérifiez que le backend est lancé.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>Boma Ride</Text>

        <Text style={styles.title}>Commander une course</Text>

        <Text style={styles.subtitle}>
          Choisissez votre véhicule et indiquez votre trajet.
        </Text>

        <Text style={styles.label}>Type de véhicule</Text>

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

        <Text style={styles.label}>Départ</Text>

        <TextInput
          style={styles.input}
          placeholder="Votre position de départ"
          placeholderTextColor="#8996A8"
          value={departure}
          onChangeText={setDeparture}
        />

        <Text style={styles.label}>Destination</Text>

        <TextInput
          style={styles.input}
          placeholder="Où voulez-vous aller ?"
          placeholderTextColor="#8996A8"
          value={destination}
          onChangeText={setDestination}
        />

        <Pressable
          style={styles.locationButton}
          onPress={() =>
            Alert.alert(
              'GPS',
              'La localisation GPS réelle sera activée dans l’étape suivante.'
            )
          }
        >
          <Text style={styles.locationText}>
            📍 Utiliser ma position GPS
          </Text>
        </Pressable>

        <Pressable
          style={[styles.requestButton, loading && styles.disabledButton]}
          onPress={requestRide}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.requestText}>
              Demander une course
            </Text>
          )}
        </Pressable>

        {ride && (
          <View style={styles.rideCard}>
            <Text style={styles.rideTitle}>
              🚕 Course #{ride.id}
            </Text>

            <Text style={styles.rideText}>
              {ride.vehicleType === 'moto' ? '🏍️ Moto' : '🚗 Voiture'}
            </Text>

            <Text style={styles.rideText}>
              📍 {ride.pickup}
            </Text>

            <Text style={styles.rideText}>
              🏁 {ride.destination}
            </Text>

            <Text style={styles.status}>
              Statut : {ride.status}
            </Text>
          </View>
        )}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Paiement mobile
          </Text>

          <Text style={styles.infoText}>
            Les moyens de paiement seront intégrés dans la prochaine
            étape du système Boma Ride.
          </Text>
        </View>

        <Pressable
          style={styles.emergencyButton}
          onPress={() =>
            Alert.alert(
              'Urgence',
              'Contact Boma Ride : 0894590792'
            )
          }
        >
          <Text style={styles.emergencyText}>
            🚨 Assistance / Urgence
          </Text>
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
    fontSize: 15,
    color: '#64748B',
    marginTop: 7,
    marginBottom: 28,
  },

  label: {
    fontSize: 15,
    fontWeight: '800',
    color: '#071A33',
    marginBottom: 9,
    marginTop: 10,
  },

  vehicleRow: {
    flexDirection: 'row',
    gap: 12,
  },

  vehicleButton: {
    flex: 1,
    minHeight: 100,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8E2EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedVehicle: {
    borderWidth: 2,
    borderColor: '#1688F5',
    backgroundColor: '#EAF4FF',
  },

  emoji: {
    fontSize: 34,
  },

  vehicleName: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: '900',
    color: '#071A33',
  },

  input: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#071A33',
    borderWidth: 1,
    borderColor: '#D8E2EF',
  },

  locationButton: {
    marginTop: 14,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#EAF4FF',
    alignItems: 'center',
  },

  locationText: {
    color: '#0754B8',
    fontWeight: '800',
  },

  requestButton: {
    marginTop: 18,
    height: 58,
    borderRadius: 16,
    backgroundColor: '#1688F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.7,
  },

  requestText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },

  rideCard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#EAF4FF',
    borderWidth: 1,
    borderColor: '#1688F5',
  },

  rideTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#071A33',
    marginBottom: 10,
  },

  rideText: {
    fontSize: 15,
    color: '#071A33',
    marginTop: 5,
  },

  status: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '900',
    color: '#0754B8',
  },

  infoCard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#071A33',
  },

  infoText: {
    marginTop: 6,
    lineHeight: 20,
    color: '#64748B',
  },

  emergencyButton: {
    marginTop: 16,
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
