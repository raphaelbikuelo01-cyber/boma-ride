import { useRouter } from 'expo-router';
import React from 'react';
import { SvgXml } from 'react-native-svg';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const logoXml = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1688F5"/>
      <stop offset="100%" stop-color="#0754B8"/>
    </linearGradient>
  </defs>

  <rect width="1024" height="1024" rx="220" fill="#071A33"/>

  <circle cx="512" cy="430" r="250" fill="url(#blue)"/>

  <text
    x="512"
    y="465"
    text-anchor="middle"
    font-family="Arial"
    font-size="190"
    font-weight="900"
    fill="#FFFFFF"
  >BR</text>

  <text
    x="512"
    y="865"
    text-anchor="middle"
    font-family="Arial"
    font-size="86"
    font-weight="700"
    letter-spacing="2"
    fill="#FFFFFF"
  >BOMA RIDE</text>
</svg>
`;

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>

        <View style={styles.logo}>
          <SvgXml xml={logoXml} width={150} height={150} />
        </View>

        <Text style={styles.title}>Boma Ride</Text>

        <Text style={styles.subtitle}>
          Votre mobilité, simplement.
        </Text>

        <View style={styles.vehicleCard}>
          <Text style={styles.vehicleTitle}>
            Moto & Voiture
          </Text>

          <View style={styles.vehicleRow}>
            <Text style={styles.vehicleEmoji}>🏍️</Text>
            <Text style={styles.vehicleEmoji}>🚗</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Accéder à Boma Ride
        </Text>

        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push('/client' as any)}
        >
          <Text style={styles.buttonEmoji}>👤</Text>

          <View>
            <Text style={styles.buttonTitle}>
              Je suis Client
            </Text>

            <Text style={styles.buttonSubtitle}>
              Commander une course
            </Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/chauffeur' as any)}
        >
          <Text style={styles.buttonEmoji}>🏍️</Text>

          <View>
            <Text style={styles.darkButtonTitle}>
              Je suis Chauffeur
            </Text>

            <Text style={styles.darkButtonSubtitle}>
              Moto ou voiture
            </Text>
          </View>
        </Pressable>

        <Pressable
          style={styles.adminButton}
          onPress={() => router.push('/admin' as any)}
        >
          <Text style={styles.adminText}>
            ⚙️ Administrateur
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          Boma Ride • Mobilité à Boma
        </Text>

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
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 45,
    paddingBottom: 30,
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 14,
    borderRadius: 30,
    overflow: 'hidden',
  },

  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#071A33',
  },

  subtitle: {
    fontSize: 16,
    color: '#607086',
    marginTop: 5,
    marginBottom: 28,
  },

  vehicleCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
  },

  vehicleTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#071A33',
    marginBottom: 18,
    textAlign: 'center',
  },

  vehicleRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  vehicleEmoji: {
    fontSize: 48,
  },

  sectionTitle: {
    alignSelf: 'flex-start',
    fontSize: 19,
    fontWeight: '900',
    color: '#071A33',
    marginBottom: 12,
  },

  primaryButton: {
    width: '100%',
    minHeight: 72,
    borderRadius: 18,
    backgroundColor: '#1688F5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },

  secondaryButton: {
    width: '100%',
    minHeight: 72,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8E2EF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },

  buttonEmoji: {
    fontSize: 30,
    marginRight: 16,
  },

  buttonTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },

  buttonSubtitle: {
    color: '#EAF4FF',
    marginTop: 3,
  },

  darkButtonTitle: {
    color: '#071A33',
    fontSize: 18,
    fontWeight: '900',
  },

  darkButtonSubtitle: {
    color: '#607086',
    marginTop: 3,
  },

  adminButton: {
    marginTop: 8,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
    backgroundColor: '#071A33',
  },

  adminText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },

  footer: {
    marginTop: 30,
    color: '#8492A6',
    fontSize: 13,
  },
});

