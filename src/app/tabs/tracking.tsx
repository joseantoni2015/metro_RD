import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RUTA_ESTACIONES = [
  {
    id: '1',
    nombre: 'Estación Francisco Gregorio Billini',
    estado: 'completado',
    hora: '08:25 AM',
  },
  {
    id: '2',
    nombre: 'Estación Centro Olímpico',
    estado: 'actual',
    hora: 'Próxima',
  },
  {
    id: '3',
    nombre: 'Estación Juan Bosch',
    estado: 'pendiente',
    hora: '08:29 AM',
  },
];

export default function SeguimientoScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isSmallPhone = width < 360;
  const [minutosRestantes, setMinutosRestantes] = useState(1);

  const abrirIndicaciones = async (nombreLugar: string) => {
    const destino = encodeURIComponent(
      `${nombreLugar}, Santo Domingo, República Dominicana`
    );
    const url =
      Platform.OS === 'ios'
        ? `http://maps.apple.com/?daddr=${destino}`
        : `https://www.google.com/maps/dir/?api=1&destination=${destino}`;

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'No se pudieron abrir las indicaciones',
        'Inténtalo de nuevo más tarde.'
      );
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setMinutosRestantes((prev) => (prev > 1 ? prev - 1 : 1));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" />

      {/* ENCABEZADO */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Volver"
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Seguimiento
        </Text>
        <TouchableOpacity
          onPress={() => setMinutosRestantes(1)}
          accessibilityRole="button"
          accessibilityLabel="Actualizar tiempo estimado"
          hitSlop={10}
        >
          <Ionicons name="refresh" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isSmallPhone && styles.scrollContentSmall,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* MAPA / RUTA ESQUEMÁTICA */}
        <View
          style={[
            styles.mapContainer,
            isSmallPhone && styles.mapContainerSmall,
          ]}
        >
          <View style={styles.map}>
            <View style={styles.routeLineFirst} />
            <View style={styles.routeLineSecond} />

            <View style={styles.originMarkerPosition}>
              <View style={styles.stationMarker}>
                <View style={styles.stationDotInner} />
              </View>
            </View>

            <View style={styles.trainMarkerPosition}>
              <View style={styles.trainMarker}>
                <Ionicons name="train" size={16} color="#FFFFFF" />
              </View>
            </View>

            <View style={styles.destinationMarkerPosition}>
              <View style={styles.destinationMarker}>
                <MaterialCommunityIcons name="train-variant" size={16} color="#FFFFFF" />
              </View>
            </View>
          </View>

          <View style={[styles.lineBadge, isSmallPhone && styles.lineBadgeSmall]}>
            <Text
              style={styles.lineBadgeText}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              Línea 2 • Dirección Centro
            </Text>
          </View>
        </View>

        {/* TARJETA DE ESTADO EN VIVO */}
        <View style={[styles.statusCard, styles.cardShadow, isSmallPhone && styles.statusCardSmall]}>
          <View
            style={[
              styles.statusIconBox,
              isSmallPhone && styles.statusIconBoxSmall,
            ]}
          >
            <Ionicons name="train" size={30} color="#6E365C" />
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusLabel}>Tren en camino</Text>
            <Text style={[styles.statusTime, isSmallPhone && styles.statusTimeSmall]}>
              {minutosRestantes} {minutosRestantes === 1 ? 'min' : 'mins'}
            </Text>
            <Text
              style={[
                styles.statusDestination,
                isSmallPhone && styles.statusDestinationSmall,
              ]}
            >
              Llegada estimada a Centro Olímpico
            </Text>
          </View>
          <View
            style={[
              styles.liveIndicator,
              isSmallPhone && styles.liveIndicatorSmall,
            ]}
          >
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>EN VIVO</Text>
          </View>
        </View>

        {/* SECCIÓN RUTA DE TU TARJETA */}
        <View style={[styles.routeSection, styles.cardShadow, isSmallPhone && styles.routeSectionSmall]}>
          <Text style={[styles.sectionTitle, isSmallPhone && styles.sectionTitleSmall]}>
            Ruta de tu tarjeta
          </Text>

          <View style={styles.timelineContainer}>
            {RUTA_ESTACIONES.map((estacion, index) => {
              const isLast = index === RUTA_ESTACIONES.length - 1;
              const isCompleted = estacion.estado === 'completado';
              const isCurrent = estacion.estado === 'actual';

              return (
                <View key={estacion.id} style={styles.timelineRow}>
                  <View style={styles.timelineLeft}>
                    {isCompleted ? (
                      <View style={styles.nodeCompleted}>
                        <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                      </View>
                    ) : isCurrent ? (
                      <View style={styles.nodeCurrent}>
                        <View style={styles.nodeCurrentInner} />
                      </View>
                    ) : (
                      <View style={styles.nodePending} />
                    )}

                    {!isLast && (
                      <View
                        style={[
                          styles.verticalConnector,
                          isCompleted && styles.verticalConnectorActive,
                        ]}
                      />
                    )}
                  </View>

                  <View style={styles.timelineContent}>
                    <View style={styles.stationHeader}>
                      <Text style={styles.stationStatusTag}>
                        {isCompleted
                          ? 'Salida:'
                          : isCurrent
                          ? 'Próxima:'
                          : 'Siguiente:'}
                      </Text>
                      <Text style={styles.stationTimeText}>{estacion.hora}</Text>
                    </View>
                    <Text
                      style={[
                        styles.stationName,
                        isCurrent && styles.stationNameCurrent,
                      ]}
                    >
                      {estacion.nombre}
                    </Text>
                    <TouchableOpacity
                      style={styles.directionsButton}
                      onPress={() => abrirIndicaciones(estacion.nombre)}
                      accessibilityRole="button"
                      accessibilityLabel={`Abrir indicaciones para ${estacion.nombre}`}
                      hitSlop={6}
                    >
                      <Ionicons
                        name="navigate-outline"
                        size={16}
                        color="#6E365C"
                      />
                      <Text style={styles.directionsButtonText}>Cómo llegar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  scrollContentSmall: {
    paddingBottom: 20,
  },
  cardShadow: {
    elevation: 2,
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  mapContainer: {
    height: 220,
    backgroundColor: '#E2E8F0',
    position: 'relative',
    overflow: 'hidden',
  },
  mapContainerSmall: {
    height: 190,
  },
  map: {
    ...StyleSheet.absoluteFill,
  },
  routeLineFirst: {
    position: 'absolute',
    width: '42%',
    height: 4,
    left: '18%',
    top: '48%',
    backgroundColor: '#6E365C',
    transform: [{ rotate: '-35deg' }],
  },
  routeLineSecond: {
    position: 'absolute',
    width: '42%',
    height: 4,
    left: '42%',
    top: '48%',
    backgroundColor: '#6E365C',
    transform: [{ rotate: '-35deg' }],
  },
  originMarkerPosition: {
    position: 'absolute',
    left: '14%',
    top: '66%',
  },
  trainMarkerPosition: {
    position: 'absolute',
    left: '47%',
    top: '43%',
  },
  destinationMarkerPosition: {
    position: 'absolute',
    left: '78%',
    top: '17%',
  },
  stationMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#6E365C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stationDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6E365C',
  },
  trainMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6E365C',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  destinationMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#6E365C',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  lineBadge: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  lineBadgeSmall: {
    left: 12,
    bottom: 10,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  lineBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
  },
  statusCardSmall: {
    marginHorizontal: 12,
    marginTop: 12,
    padding: 12,
  },
  statusIconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    backgroundColor: '#F6EEF3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  statusIconBoxSmall: {
    width: 44,
    height: 44,
    borderRadius: 12,
    marginRight: 10,
  },
  statusInfo: {
    flex: 1,
  },
  statusLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#68768A',
  },
  statusTime: {
    fontSize: 24,
    fontWeight: '800',
    color: '#6E365C',
    marginVertical: 2,
  },
  statusTimeSmall: {
    fontSize: 21,
  },
  statusDestination: {
    fontSize: 12,
    color: '#344054',
    fontWeight: '500',
  },
  statusDestinationSmall: {
    fontSize: 11,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  liveIndicatorSmall: {
    paddingHorizontal: 6,
    marginLeft: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
    marginRight: 4,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#15803D',
  },
  routeSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 18,
    borderRadius: 16,
  },
  routeSectionSmall: {
    marginHorizontal: 12,
    marginTop: 12,
    padding: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 16,
  },
  sectionTitleSmall: {
    fontSize: 15,
    marginBottom: 14,
  },
  timelineContainer: {
    paddingLeft: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    minHeight: 58,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 28,
    marginRight: 12,
  },
  nodeCompleted: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#6E365C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeCurrent: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#F6EEF3',
    borderWidth: 2,
    borderColor: '#6E365C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeCurrentInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6E365C',
  },
  nodePending: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    marginTop: 2,
  },
  verticalConnector: {
    width: 2,
    flex: 1,
    backgroundColor: '#CBD5E1',
    marginVertical: 4,
  },
  verticalConnectorActive: {
    backgroundColor: '#6E365C',
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 16,
  },
  stationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  stationStatusTag: {
    fontSize: 12,
    fontWeight: '600',
    color: '#68768A',
  },
  stationTimeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#98A2B3',
  },
  stationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344054',
  },
  stationNameCurrent: {
    color: '#6E365C',
    fontWeight: '700',
  },
  directionsButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 10,
    marginTop: 4,
    borderRadius: 10,
    backgroundColor: '#F6EEF3',
  },
  directionsButtonText: {
    color: '#6E365C',
    fontSize: 12,
    fontWeight: '700',
  },
});