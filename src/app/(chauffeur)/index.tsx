import React, { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const API_URL = 'http://127.0.0.1:3000';
const DRIVER_ID = 1;

type Ride = {
  id: number;
  clientId: number;
  driverId: number | null;
  vehicleType: 'moto' | 'voiture';
  pickup: string;
  destination: string;
  status: string;
  createdAt: string;
};

export default function ChauffeurScreen() {
  const [online, setOnline] = useState(false);
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(false);

  const api = async (path: string, options?: RequestInit) => {
    const response = await fetch(`${API_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok || data.success === false) {
      throw new Error(data.message || 'Erreur serveur');
    }

    return data;
  };

  const loadRides = useCallback(async () => {
    try {
      setLoading(true);

      const data = await api('/api/rides');

      const available = data.rides.filter(
        (ride: Ride) =>
          ride.status === 'requested' &&
          ride.vehicleType === 'moto'
      );

      setRides(available);
    } catch (error) {
      Alert.alert(
        'Erreur',
        error instanceof Error
          ? error.message
          : 'Impossible de récupérer les courses.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleOnline = async () => {
    try {
      const newOnline = !online;

      await api(`/api/drivers/${DRIVER_ID}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          isOnline: newOnline ? 1 : 0,
          isAvailable: newOnline ? 1 : 0,
        }),
      });

      setOnline(newOnline);

      if (newOnline) {
        await loadRides();
      } else {
        setRides([]);
      }

      Alert.alert(
        'Boma Ride',
        newOnline
          ? 'Vous êtes maintenant en ligne.'
          : 'Vous êtes maintenant hors ligne.'
      );
    } catch (error) {
      Alert.alert(
        'Erreur',
        error instanceof Error
          ? error.message
          : 'Impossible de modifier votre statut.'
      );
    }
  };

  const acceptRide = async (rideId: number) => {
    try {
      setLoading(true);

      await api(`/api/rides/${rideId}/accept`, {
        method: 'POST',
        body: JSON.stringify({
          driverId: DRIVER_ID,
        }),
      });

      Alert.alert('Course acceptée', 'La course vous est maintenant attribuée.');

      await loadRides();
    } catch (error) {
      Alert.alert(
        'Impossible',
        error instanceof Error
          ? error.message
          : 'Impossible d’accepter la course.'
      );
    } finally {
      setLoading(false);
    }
  };

  const startRide = async (rideId: number) => {
    try {
      setLoading(true);

      await api(`/api/rides/${rideId}/start`, {
        method: 'POST',
        body: JSON.stringify({
          driverId: DRIVER_ID,
        }),
      });

      Alert.alert('Course démarrée', 'La course est maintenant en cours.');

      await loadRides();
    } catch (error) {
      Alert.alert(
        'Impossible',
        error instanceof Error
          ? error.message
          : 'Impossible de démarrer la course.'
      );
    } finally {
      setLoading(false);
    }
  };

  const completeRide = async (rideId: number) => {
    try {
      setLoading(true);

      await api(`/api/rides/${rideId}/complete`, {
        method: 'POST',
        body: JSON.stringify({
          driverId: DRIVER_ID,
        }),
      });

      Alert.alert('Course terminée', 'La course a été terminée avec succès.');

      await loadRides();
    } catch (error) {
      Alert.alert(
        'Impossible',
        error instanceof Error
          ? error.message
          : 'Impossible de terminer la course.'
      );
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    if (!online) {
      Alert.alert('Hors ligne', 'Connectez-vous d’abord comme chauffeur.');
      return;
    }

    await loadRides();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.brand}>Boma Ride</Text>

        <Text style={styles.title}>Espace Chauffeur</Text>

        <Text style={styles.subtitle}>
          Gérez vos courses directement avec le serveur Boma Ride.
        </Text>

        <View style={styles.statusCard}>
          <View>
            <Text style={styles.statusLabel}>Statut chauffeur</Text>

            <Text style={styles.statusValue}>
              {online ? '🟢 En ligne' : '⚪ Hors ligne'}
            </Text>
          </View>

          <Pressable
            style={[
              styles.statusButton,
              online && styles.offlineButton,
            ]}
            onPress={toggleOnline}
            disabled={loading}
          >
            <Text style={styles.statusButtonText}>
              {online ? 'Hors ligne' : 'Me connecter'}
            </Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.refreshButton}
          onPress={refresh}
          disabled={loading}
        >
          <Text style={styles.refreshText}>
            🔄 Actualiser les courses
          </Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Courses disponibles
          </Text>

          <Text style={styles.bigNumber}>
            {rides.length}
          </Text>

          <Text style={styles.muted}>
            {online
              ? 'Courses disponibles pour votre moto.'
              : 'Connectez-vous pour recevoir des courses.'}
          </Text>
        </View>

        {rides.map((ride) => (
          <View key={ride.id} style={styles.rideCard}>
            <Text style={styles.rideTitle}>
              🚕 Course #{ride.id}
            </Text>

            <Text style={styles.route}>
              📍 Départ
            </Text>

            <Text style={styles.routeValue}>
              {ride.pickup}
            </Text>

            <Text style={styles.route}>
              🏁 Destination
            </Text>

            <Text style={styles.routeValue}>
              {ride.destination}
            </Text>

            <Text style={styles.statusRide}>
              Statut : {ride.status}
            </Text>

            {ride.status === 'requested' && (
              <Pressable
                style={styles.acceptButton}
                onPress={() => acceptRide(ride.id)}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  ✅ Accepter la course
                </Text>
              </Pressable>
            )}
          </View>
        ))}

        {online && rides.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>
              Aucune nouvelle course
            </Text>

            <Text style={styles.muted}>
              Appuyez sur « Actualiser les courses » pour vérifier.
            </Text>
          </View>
        )}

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
  refreshButton: {
    marginTop: 14,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#EAF4FF',
    alignItems: 'center',
  },
  refreshText: {
    color: '#0754B8',
    fontWeight: '900',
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
    lineHeight: 20,
  },
  rideCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#D8E2EF',
  },
  rideTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#071A33',
    marginBottom: 14,
  },
  route: {
    marginTop: 7,
    color: '#64748B',
    fontSize: 13,
    fontWeight: '800',
  },
  routeValue: {
    marginTop: 3,
    color: '#071A33',
    fontSize: 16,
    fontWeight: '800',
  },
  statusRide: {
    marginTop: 14,
    color: '#1688F5',
    fontWeight: '900',
  },
  acceptButton: {
    marginTop: 16,
    backgroundColor: '#1688F5',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  emptyCard: {
    marginTop: 14,
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#071A33',
  },
  emergencyButton: {
    marginTop: 18,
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

EOF
npx tsc --noEmit
