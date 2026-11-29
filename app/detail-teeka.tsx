import { router } from 'expo-router';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Syringe, CalendarDays, MapPin, Bell } from 'lucide-react-native';
import { useSpeak } from '@/hooks/useSpeak';

const INFO = 'Agle teeka 5 December ko, Anganwadi Kendra mein hoga.';

export default function TeekaScreen() {
  const { speak, stop, speaking } = useSpeak();

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        <LinearGradient
          colors={['#fbbf24', '#f59e0b', '#d97706']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.headerRow}>
            <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Wapas">
              <ArrowLeft size={34} color="#fff" strokeWidth={2.5} />
            </Pressable>
            <Text style={styles.title}>Teeka</Text>
            <View style={{ width: 34 }} />
          </View>
          <View style={styles.heroIcon}>
            <Syringe size={64} color="#fff" strokeWidth={2.2} />
          </View>
          <Text style={styles.heroSub}>Agle teeka ki date</Text>
        </LinearGradient>

        <View style={styles.calendarCard}>
          <View style={styles.calendarTop}>
            <CalendarDays size={34} color="#b45309" strokeWidth={2.2} />
            <Text style={styles.calMonth}>December</Text>
          </View>
          <View style={styles.calBigDate}>
            <Text style={styles.calDay}>5</Text>
          </View>
          <View style={styles.calRow}>
            <MapPin size={26} color="#d97706" strokeWidth={2.2} />
            <Text style={styles.calPlace}>Anganwadi Kendra</Text>
          </View>
          <Text style={styles.calTime}>Subah 9 baje se 12 baje tak</Text>

          <Pressable
            onPress={() => (speaking ? stop() : speak(INFO))}
            style={({ pressed }) => [styles.playBtn, pressed && { transform: [{ scale: 0.96 }] }]}
            accessibilityRole="button"
            accessibilityLabel={speaking ? 'Ruko' : 'Sunno'}
          >
            <Bell size={30} color="#fff" />
            <Text style={styles.playText}>{speaking ? 'Ruko' : 'Sunno'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fffbeb' },
  scroll: { paddingBottom: 40 },
  hero: {
    paddingTop: 16,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 8,
  },
  title: {
    fontFamily: 'Baloo2-ExtraBold',
    fontSize: 30,
    color: '#fff',
  },
  heroIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ffffff33',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  heroSub: {
    fontFamily: 'Baloo2-SemiBold',
    fontSize: 22,
    color: '#fff',
    opacity: 0.95,
  },
  calendarCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  calendarTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  calMonth: {
    fontFamily: 'Baloo2-Bold',
    fontSize: 26,
    color: '#b45309',
  },
  calBigDate: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#fef3c7',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    borderWidth: 4,
    borderColor: '#fbbf24',
  },
  calDay: {
    fontFamily: 'Baloo2-ExtraBold',
    fontSize: 84,
    color: '#b45309',
  },
  calRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  calPlace: {
    fontFamily: 'Baloo2-SemiBold',
    fontSize: 24,
    color: '#92400e',
  },
  calTime: {
    fontFamily: 'Baloo2-Medium',
    fontSize: 18,
    color: '#a16207',
    marginTop: 6,
  },
  playBtn: {
    marginTop: 24,
    backgroundColor: '#f59e0b',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: 18,
    shadowColor: '#d97706',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  playText: {
    fontFamily: 'Baloo2-Bold',
    fontSize: 26,
    color: '#fff',
  },
});
