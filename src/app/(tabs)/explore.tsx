import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerCard}>
          <Text style={styles.badgeText}>CAMPUS GUIDE</Text>
          <Text style={styles.title}>Explore CampusStore</Text>
          <Text style={styles.subtitle}>
            Discover everyday academic, dorm, and snack essentials stocked for students on campus.
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>Store Hours</Text>
          <Text style={styles.infoBody}>Monday – Saturday: 8:00 AM to 9:00 PM</Text>
          <Text style={styles.infoBody}>Sunday: 10:00 AM to 6:00 PM</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>Pickup Desk</Text>
          <Text style={styles.infoBody}>
            Student Union Building, Ground Floor — North Campus Quad
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoHeading}>Browsing Mode</Text>
          <Text style={styles.infoBody}>
            Use the Home tab to browse product categories, inspect pack sizes, and view campus pricing.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F6F1',
  },
  scrollContent: {
    padding: 16,
    gap: 14,
  },
  headerCard: {
    backgroundColor: '#1B3B2B',
    borderRadius: 16,
    padding: 20,
    gap: 8,
  },
  badgeText: {
    color: '#F4A261',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#DCE7E0',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    gap: 6,
  },
  infoHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B3B2B',
  },
  infoBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5C6B63',
  },
});
