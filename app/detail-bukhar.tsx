import { useState } from 'react';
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
import { ArrowLeft, Play, Square, Hand, Pill, Stethoscope } from 'lucide-react-native';
import { useSpeak } from '@/hooks/useSpeak';

const ANSWER =
  'Pehle thande paani se patti karo. Agar 2 din se zyada bukhar hai, toh hospital jao.';

export default function BukharScreen() {
  const { speak, stop, speaking, supported } = useSpeak();
  const [shown, setShown] = useState(false);

  const toggle = () => {
    if (speaking) {
      stop();
      return;
    }
    setShown(true);
    speak(ANSWER);
  };

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        <LinearGradient
          colors={['#fb7185', '#f43f5e', '#e11d48']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.headerRow}>
            <Pressable
              onPress={() => router.back()}
              hitSlop={12}
              accessibilityLabel="Wapas"
            >
              <ArrowLeft size={34} color="#fff" strokeWidth={2.5} />
            </Pressable>
            <Text style={styles.title}>Bukhar</Text>
            <View style={{ width: 34 }} />
          </View>
          <View style={styles.heroIcon}>
            <Stethoscope size={64} color="#fff" strokeWidth={2.2} />
          </View>
          <Text style={styles.heroSub}>Bimari ke upay</Text>
        </LinearGradient>

        <View style={styles.answerCard}>
          <Text style={styles.answerLabel}>Didi ka jawab</Text>
          <Text style={styles.answerText}>{ANSWER}</Text>

          <Pressable
            onPress={toggle}
            style={({ pressed }) => [styles.playBtn, pressed && { transform: [{ scale: 0.96 }] }]}
            accessibilityRole="button"
            accessibilityLabel={speaking ? 'Ruko' : 'Sunno'}
          >
            {speaking ? <Square size={36} color="#fff" /> : <Play size={36} color="#fff" />}
            <Text style={styles.playText}>{speaking ? 'Ruko' : 'Sunno'}</Text>
          </Pressable>
          {!supported && shown && (
            <Text style={styles.note}>Is phone par awaz available nahi hai.</Text>
          )}
        </View>

        <View style={styles.iconsRow}>
          <View style={styles.iconCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#fce7f3' }]}>
              <Hand size={42} color='#db2777' strokeWidth={2.2} />
            </View>
            <Text style={styles.iconLabel}>Patti</Text>
          </View>
          <View style={styles.iconCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#dcfce7' }]}>
              <Pill size={42} color='#16a34a' strokeWidth={2.2} />
            </View>
            <Text style={styles.iconLabel}>Dawai</Text>
          </View>
          <View style={styles.iconCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#fef9c3' }]}>
              <Stethoscope size={42} color='#ca8a04' strokeWidth={2.2} />
            </View>
            <Text style={styles.iconLabel}>Doctor</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fff5f5' },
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
  answerCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  answerLabel: {
    fontFamily: 'Baloo2-SemiBold',
    fontSize: 20,
    color: '#e11d48',
    marginBottom: 10,
  },
  answerText: {
    fontFamily: 'Baloo2-Medium',
    fontSize: 26,
    color: '#1f2937',
    lineHeight: 38,
  },
  playBtn: {
    marginTop: 22,
    backgroundColor: '#22c55e',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 16,
    borderRadius: 18,
    shadowColor: '#16a34a',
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
  note: {
    marginTop: 12,
    fontFamily: 'Baloo2-Medium',
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  iconsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 28,
    paddingHorizontal: 16,
  },
  iconCard: { alignItems: 'center' },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLabel: {
    marginTop: 12,
    fontFamily: 'Baloo2-Bold',
    fontSize: 24,
    color: '#374151',
  },
});
