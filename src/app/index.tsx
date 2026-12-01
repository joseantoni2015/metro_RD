import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  Dimensions,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    
<View style={styles.container}>
  <StatusBar barStyle="light-content" />
  {/* la imagen de fondo */}
  <ImageBackground
    source={require('../../assets/images/metro1.jpeg')}
    style={styles.headerImage}
    resizeMode="cover"
  >
    <LinearGradient
      colors={[
        'rgba(221, 84, 58, 0.25)',
        'rgba(110, 54, 92, 0.85)',
        'rgb(179, 83, 101)'
      ]}
      locations={[0, 0.55, 1]}
      style={styles.imageOverlay}
    />
  </ImageBackground>

  <LinearGradient
    colors={['#DD543A', '#BE374B', '#6E365C', '#263684']}
    locations={[0, 0.40, 0.70, 1]}
    style={styles.contentContainer}
  >

      {/* anucion  */}
    <View style={styles.brandContainer}>
      <View style={styles.logoIconWrapper}>
        <MaterialCommunityIcons
          name="subway-variant"
          size={64}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.title}>METRO</Text>
      <Text style={styles.subtitle}>SANTO DOMINGO</Text>
      <Text style={styles.tagline}>
        Tu tarjeta, más cerca de ti
      </Text>
    </View>
  {/* ir al dashboard */}
    <View style={styles.footerContainer}>
      <TouchableOpacity
        style={styles.startButton}
        activeOpacity={0.85}
        onPress={() => router.replace('/tabs/dashboard')}
      >
        <Text style={styles.startButtonText}>Comenzar</Text>
        <Ionicons
          name="chevron-forward"
          size={20}
          color="#DD543A"
        />
      </TouchableOpacity>
    </View>
  </LinearGradient>
</View>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#003893' },
  headerImage: { width: '100%', height: height * 0.48 },
  imageOverlay: { flex: 1 },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingBottom: 48,
    marginTop: -20,
  },
  brandContainer: { alignItems: 'center', marginTop: 10 },
  logoIconWrapper: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  title: { fontSize: 38, fontWeight: '900', color: '#FFFFFF', letterSpacing: 3, lineHeight: 42 },
  subtitle: { fontSize: 16, fontWeight: '700', color: '#E0E8F5', letterSpacing: 4, marginTop: 2 },
  tagline: { fontSize: 16, color: '#B8C9E6', marginTop: 18, textAlign: 'center' },
  footerContainer: { width: '100%', alignItems: 'center' },
  startButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  startButtonText: { color: '#003893', fontSize: 17, fontWeight: '700', marginRight: 8 },
});