import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, type Href } from 'expo-router';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MENU_ITEMS = [
  {
    label: 'Seguimiento',
    icon: 'location',
    route: '/tabs/tracking',
  },
  {
    label: 'Pagos',
    icon: 'wallet',
    route: '/tabs/payments',
  },
  {
    label: 'Recargas',
    icon: 'flash',
    route: '/recharge',
  },
  {
    label: 'Configuración',
    icon: 'settings',
    route: '/tabs/profile',
  },
] as const;

export default function DashboardScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const isSmall = width < 360;
  const isTablet = width >= 768;

  const irA = (ruta: string) => {
    router.push(ruta as Href);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" />

      {/* ENCABEZADO */}
      <View style={styles.header}>
        <View style={styles.headerSpacer} />

        <Text style={styles.headerTitle}>
          Metro Santo Domingo
        </Text>

        <TouchableOpacity
          onPress={() => irA('/tabs/profile')}
          style={styles.notificationButton}
          accessibilityLabel="Abrir configuración"
        >
          <Ionicons
            name="settings-outline"
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            padding: isSmall ? 12 : 20,
            maxWidth: isTablet ? 700 : undefined,
          },
        ]}
      >
        {/* TARJETA DEL METRO */}
        <LinearGradient
          colors={[
            'rgb(240, 166, 135)',
            'rgba(203, 115, 71, 0.85)',
            'rgb(4, 34, 122)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.metroCard,
            { minHeight: isSmall ? 185 : 210 },
          ]}
        >
          <View
            style={styles.mascotWrapper}
            pointerEvents="none"
          >
            <Image
              source={require('../../../assets/images/colibre.png')}
              style={styles.mascotImage}
              resizeMode="contain"
              accessibilityLabel="Colibrí de Santo Domingo 2026"
            />
          </View>

          <View style={styles.cardTopRow}>
            <View style={styles.cardLogoRow}>
              <MaterialCommunityIcons
                name="subway-variant"
                size={isSmall ? 32 : 40}
                color="#FFFFFF"
              />

              <View style={styles.cardBrandContainer}>
                <Text style={styles.cardBrand}>METRO</Text>
                <Text style={styles.cardSubBrand}>
                  SANTO DOMINGO
                </Text>
              </View>
            </View>

            <MaterialCommunityIcons
              name="contactless-payment"
              size={34}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.cardBottom}>
            <Text style={styles.cardNumber}>
              Juegos EE.UU. y del Caribe 2026
            </Text>
            <Text style={styles.cardFooter}>
              TARJETA DEL METRO
            </Text>
          </View>
        </LinearGradient>

        {/* SALDO DISPONIBLE */}
        <View style={[styles.balanceSection, styles.cardShadow]}>
          <Text style={styles.balanceLabel}>
            Saldo Disponible
          </Text>

          <Text style={styles.balanceAmount}>
            RD$150.00
          </Text>

          <View style={styles.quickActionRow}>
            <TouchableOpacity
              style={styles.primaryActionBtn}
              onPress={() => irA('/recharge')}
            >
              <Ionicons
                name="card-outline"
                size={18}
                color="#FFFFFF"
              />
              <Text style={styles.primaryActionText}>
                Recargar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryActionBtn}
              onPress={() => irA('/historia')}
            >
              <Ionicons
                name="time-outline"
                size={18}
                color="#6E365C"
              />
              <Text style={styles.secondaryActionText}>
                Historial
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* INFORMACIÓN DE LA TARJETA */}
        <View style={[styles.realtimeCard, styles.cardShadow]}>
          <View style={styles.realtimeHeader}>
            <Text style={styles.sectionTitle}>
              Tu tarjeta en tiempo real
            </Text>

            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>Activa</Text>
            </View>
          </View>

          <View style={styles.trainInfoRow}>
            <View style={styles.trainIconBox}>
              <MaterialCommunityIcons
                name="train"
                size={28}
                color="#6E365C"
              />
            </View>

            <View style={styles.trainDetails}>
              <Text style={styles.nextTrainLabel}>
                Próximo tren
              </Text>
              <Text style={styles.nextTrainTime}>
                2 min
              </Text>
              <Text style={styles.stationText}>
                Estación: Centro Olímpico
              </Text>
            </View>
          </View>
        </View>

        {/* MENÚ DE OPCIONES */}
        <View style={styles.gridContainer}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.gridItem, styles.cardShadow]}
              onPress={() => irA(item.route)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={item.icon}
                size={24}
                color="#6E365C"
              />
              <Text style={styles.gridLabel}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#6E365C',
  },
  header: {
    backgroundColor: '#B35365',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerSpacer: {
    width: 32,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  notificationButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  scrollContent: {
    width: '100%',
    alignSelf: 'center',
    flexGrow: 1,
    paddingBottom: 30,
  },
  cardShadow: {
    elevation: 2,
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  metroCard: {
    width: '100%',
    borderRadius: 20,
    padding: 22,
    justifyContent: 'space-between',
    overflow: 'hidden',
    elevation: 6,
  },
  mascotWrapper: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '55%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  mascotImage: {
    width: '100%',
    height: '100%',
    opacity: 0.85,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 2,
  },
  cardLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardBrandContainer: {
    marginLeft: 10,
  },
  cardBrand: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
  cardSubBrand: {
    color: '#D0DDF5',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  cardBottom: {
    marginTop: 25,
    zIndex: 2,
  },
  cardNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  cardFooter: {
    color: '#D0DDF5',
    fontSize: 10,
    letterSpacing: 1.5,
    marginTop: 4,
  },
  balanceSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 13,
    color: '#68768A',
    fontWeight: '600',
  },
  balanceAmount: {
    fontSize: 34,
    fontWeight: '800',
    color: '#101828',
    marginVertical: 6,
  },
  quickActionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
    width: '100%',
  },
  primaryActionBtn: {
    flex: 1,
    backgroundColor: '#6E365C',
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  secondaryActionBtn: {
    flex: 1,
    backgroundColor: '#EEF3FA',
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  secondaryActionText: {
    color: '#6E365C',
    fontWeight: '700',
    fontSize: 14,
  },
  realtimeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginTop: 16,
  },
  realtimeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#101828',
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#12B76A',
  },
  activeText: {
    color: '#12B76A',
    fontSize: 12,
    fontWeight: '700',
  },
  trainInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 14,
  },
  trainIconBox: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#EEF3FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trainDetails: {
    flex: 1,
  },
  nextTrainLabel: {
    fontSize: 12,
    color: '#68768A',
  },
  nextTrainTime: {
    fontSize: 22,
    fontWeight: '800',
    color: '#6E365C',
  },
  stationText: {
    fontSize: 13,
    color: '#344054',
    marginTop: 2,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  gridItem: {
    flexBasis: '46%',
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridLabel: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#101828',
  },
});