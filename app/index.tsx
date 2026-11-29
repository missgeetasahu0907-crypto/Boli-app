import { useState } from 'react';
import { router } from 'expo-router';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Dimensions,
  Animated,
  Easing,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Mic,
  Stethoscope,
  Syringe,
  HeartHandshake,
  Waves,
  Volume2,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');
const CARD_W = width - 32;

type CardDef = {
  id: 'bukhar' | 'teeka' | 'yojana';
  title: string;
  subtitle: string;
  colors: [string, string, string];
  icon: typeof Stethoscope;
};

const CARDS: CardDef[] = [
  {
    id: 'bukhar',
    title: 'Bukhar',
    subtitle: 'Bimari ke upay',
    colors: ['#fb7185', '#f43f5e', '#e11d48'],
    icon: Stethoscope,
  },
  {
    id: 'teeka',
    title: 'Teeka',
    subtitle: 'Agle teeka ki date',
    colors: ['#fbbf24', '#f59e0b', '#d97706'],
    icon: Syringe,
  },
  {
    id: 'yojana',
    title: 'Yojana',
    subtitle: 'Sarkari yojana jaankari',
    colors: ['#ec4899', '#db2777', '#be185d'],
    icon: HeartHandshake,
  },
];

export default function HomeScreen() {
  const [listening, setListening] = useState(false);
  const [scale] = useState(new Animated.Value(1));

  const toggleMic = () => {
    if (listening) {
      setListening(false);
      return;
    }
    setListening(true);
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.12,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
    setTimeout(() => {
      setListening(false);
      scale.setValue(1);
    }, 4500);
  };

  const openCard = (id: CardDef['id']) => router.push(`/detail-${id}`);

  return (
    <SafeAreaView style={styles.flex}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        <LinearGradient
          colors={['#fde68a', '#fef3c7', '#fef9e7']}
          style={styles.header}
        >
          <Text style={styles.namaste}>Namaste Didi</Text>
          <Text style={styles.tagline}>Boli aapki madad ke liye</Text>
        </LinearGradient>

        <View style={styles.micWrap}>
          <Animated.View
            style={[
              styles.micRing,
              listening && { transform: [{ scale }] },
            ]}
          >
            {listening && (
              <View style={styles.rippleOuter}>
                <View style={styles.rippleInner} />
              </View>
            )}
            <Pressable
              onPress={toggleMic}
              style={({ pressed }) => [
                styles.micButton,
                pressed && { transform: [{ scale: 0.94 }] },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Dabao aur Bolo"
            >
              {listening ? (
                <Waves size={72} color="#fff" strokeWidth={2.5} />
              ) : (
                <Mic size={72} color="#fff" strokeWidth={2.5} />
              )}
            </Pressable>
          </Animated.View>
          <Text style={styles.micLabel}>
            {listening ? 'Sun rahe hoon...' : 'Dabao aur Bolo'}
          </Text>
        </View>

        <View style={styles.cards}>
          {CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <Pressable
                key={c.id}
                onPress={() => openCard(c.id)}
                style={({ pressed }) => [
                  styles.cardPress,
                  pressed && { transform: [{ scale: 0.97 }] },
                ]}
                accessibilityRole="button"
                accessibilityLabel={c.title}
              >
                <LinearGradient
                  colors={[c.colors[0], c.colors[2]]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.card}
                >
                  <View style={styles.cardIconWrap}>
                    <Icon size={52} color="#fff" strokeWidth={2.2} />
                  </View>
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{c.title}</Text>
                    <Text style={styles.cardSubtitle}>{c.subtitle}</Text>
                  </View>
                </LinearGradient>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#fef9e7' },
  scroll: { paddingBottom: 32 },
  header: {
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: 'center',
  },
  namaste: {
    fontFamily: 'Baloo2-ExtraBold',
    fontSize: 40,
    color: '#b45309',
    textAlign: 'center',
  },
  tagline: {
    fontFamily: 'Baloo2-Medium',
    fontSize: 20,
    color: '#92400e',
    marginTop: 2,
  },
  micWrap: {
    alignItems: 'center',
    marginVertical: 28,
  },
  micRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 6,
    borderColor: '#86efac',
  },
  rippleOuter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 100,
    backgroundColor: '#22c55e44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rippleInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#22c55e66',
  },
  micButton: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#16a34a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  micLabel: {
    marginTop: 18,
    fontFamily: 'Baloo2-Bold',
    fontSize: 28,
    color: '#15803d',
  },
  cards: {
    paddingHorizontal: 16,
    gap: 18,
  },
  cardPress: { width: CARD_W, alignSelf: 'center' },
  card: {
    width: '100%',
    height: 130,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  cardIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#ffffff33',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { marginLeft: 18, flex: 1 },
  cardTitle: {
    fontFamily: 'Baloo2-ExtraBold',
    fontSize: 34,
    color: '#fff',
  },
  cardSubtitle: {
    fontFamily: 'Baloo2-Medium',
    fontSize: 18,
    color: '#fff',
    opacity: 0.92,
    marginTop: 2,
  },
});
