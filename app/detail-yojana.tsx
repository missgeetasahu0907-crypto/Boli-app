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
import {
  ArrowLeft,
  HeartHandshake,
  FileText,
  Banknote,
  Baby,
  Play,
  Square,
} from 'lucide-react-native';
import { useSpeak } from '@/hooks/useSpeak';

const ITEMS = [
  { label: 'Aadhar Card', icon: FileText, color: '#f59e0b' },
  { label: 'Bank Passbook', icon: Banknote, color: '#16a34a' },
  { label: 'Beti ka Janm Praman Patra', icon: Baby, color: '#db2777' },
];

const INFO =
  'Ladli Laxmi yojana ke liye chahiye: Aadhar Card, Bank Passbook, aur Beti ka Janm Praman Patra.';

export default function YojanaScreen() {
  const { speak, stop, speaking } = useSpeak();

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        <LinearGradient
          colors={['#ec4899', '#db2777', '#be185d']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.headerRow}>
            <Pressable onPress={() => router.back()} hitSlop={12} accessibilityLabel="Wapas">
              <ArrowLeft size={34} color="#fff" strokeWidth={2.5} />
            </Pressable>
            <Text style={styles.title}>Yojana</Text>
            <View style={{ width: 34 }} />
          </View>
          <View style={styles.heroIcon}>
            <HeartHandshake size={64} color="#fff" strokeWidth={2.2} />
          </View>
          <Text style={styles.heroSub}>Ladli Laxmi Yojana</Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ladli Laxmi ke liye chahiye:</Text>

          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <View key={it.label} style={styles.itemRow}>
                <View style={[styles.itemNum, { backgroundColor: it.color }]}>
                  <Text style={styles.itemNumText}>{i + 1}</Text>
                </View>
                <View style={[styles.itemIcon, { backgroundColor: `${it.color}22` }]}>
                  <Icon size={36} color={it.color} strokeWidth={2.2} />
                </View>
                <Text style={styles.itemLabel}>{it.label}</Text>
              </View>
            );
          })}

          <Pressable
            onPress={() => (speaking ? stop() : speak(INFO))}
            style={({ pressed }) => [styles.playBtn, pressed && { transform: [{ scale: 0.96 }] }]}
            accessibilityRole="button"
            accessibilityLabel={speaking ? 'Ruko' : 'Sunno'}
          >
            {speaking ? <Square size={34} color="#fff" /> : <Play size={34} color="#fff" />}
            <Text style={styles.playText}>{speaking ? 'Ruko' : 'Sunno'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fdf2f8' },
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
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  cardTitle: {
    fontFamily: 'Baloo2-Bold',
    fontSize: 26,
    color: '#be185d',
    marginBottom: 20,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },
  itemNum: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemNumText: {
    fontFamily: 'Baloo2-ExtraBold',
    fontSize: 22,
    color: '#fff',
  },
  itemIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLabel: {
    flex: 1,
    fontFamily: 'Baloo2-SemiBold',
    fontSize: 22,
    color: '#1f2937',
  },
  playBtn: {
    marginTop: 24,
    backgroundColor: '#ec4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 16,
    borderRadius: 18,
    shadowColor: '#be185d',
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
