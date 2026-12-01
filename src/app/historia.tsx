import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOVIMIENTOS_DATA = [
  {
    id: '1',
    tipo: 'recarga',
    titulo: 'Recarga en Línea',
    fecha: '25 Nov, 10:15',
    monto: '+RD$100.00',
    icono: 'add-circle-outline',
    colorFondo: '#E6F7ED',
    colorIcono: '#12B76A',
  },
  {
    id: '2',
    tipo: 'pago',
    titulo: 'Pago de Servicio',
    fecha: '23 Nov, 14:20',
    monto: '-RD$50.00',
    icono: 'card-outline',
    colorFondo: '#F6EEF3',
    colorIcono: '#6E365C',
  },
  {
    id: '3',
    tipo: 'viaje',
    titulo: 'Viaje en Metro',
    fecha: '18 Nov, 09:20',
    monto: '-RD$20.00',
    icono: 'train-outline',
    colorFondo: '#F6EEF3',
    colorIcono: '#6E365C',
  },
  {
    id: '4',
    tipo: 'recarga',
    titulo: 'Recarga en Línea',
    fecha: '14 Nov, 12:10',
    monto: '+RD$200.00',
    icono: 'add-circle-outline',
    colorFondo: '#E6F7ED',
    colorIcono: '#12B76A',
  },
  {
    id: '5',
    tipo: 'viaje',
    titulo: 'Viaje en Metro',
    fecha: '12 Nov, 08:05',
    monto: '-RD$20.00',
    icono: 'train-outline',
    colorFondo: '#F6EEF3',
    colorIcono: '#6E365C',
  },
  {
    id: '6',
    tipo: 'pago',
    titulo: 'Pago de Servicio',
    fecha: '10 Nov, 16:30',
    monto: '-RD$50.00',
    icono: 'card-outline',
    colorFondo: '#F6EEF3',
    colorIcono: '#6E365C',
  },
] as const;

const FILTROS = [
  { id: 'todo', label: 'Todo' },
  { id: 'recarga', label: 'Recargas' },
  { id: 'pago', label: 'Pagos' },
  { id: 'viaje', label: 'Viajes' },
];

export default function HistorialScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isSmallPhone = width < 360;
  const isTablet = width >= 768;
  const [filtroActivo, setFiltroActivo] = useState('todo');

  const volver = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/tabs/dashboard' as Href);
  };

  const movimientosFiltrados = MOVIMIENTOS_DATA.filter((item) =>
    filtroActivo === 'todo' ? true : item.tipo === filtroActivo
  );

  const renderMovimiento = ({ item }: { item: (typeof MOVIMIENTOS_DATA)[number] }) => {
    const esIngreso = item.tipo === 'recarga';

    return (
      <View style={[styles.card, styles.cardShadow, isSmallPhone && styles.cardSmall]}>
        <View
          style={[
            styles.iconContainer,
            isSmallPhone && styles.iconContainerSmall,
            { backgroundColor: item.colorFondo },
          ]}
        >
          <Ionicons
            name={item.icono}
            size={isSmallPhone ? 19 : 22}
            color={item.colorIcono}
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={[styles.titulo, isSmallPhone && styles.tituloSmall]} numberOfLines={1}>
            {item.titulo}
          </Text>
          <Text style={styles.fecha}>{item.fecha}</Text>
        </View>

        <Text
          style={[
            styles.monto,
            isSmallPhone && styles.montoSmall,
            { color: esIngreso ? '#12B76A' : '#101828' },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {item.monto}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" />

      {/* ENCABEZADO */}
      <View style={[styles.header, isSmallPhone && styles.headerSmall]}>
        <TouchableOpacity
          onPress={volver}
          style={[styles.backButton, isSmallPhone && styles.backButtonSmall]}
          accessibilityRole="button"
          accessibilityLabel="Regresar"
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text
          style={[styles.headerTitle, isSmallPhone && styles.headerTitleSmall]}
          numberOfLines={2}
          adjustsFontSizeToFit
        >
          Historial de Movimientos
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* CONTENEDOR PRINCIPAL */}
      <View style={styles.body}>
        {/* BARRA DE FILTROS */}
        <View style={styles.filtrosContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              styles.filtrosContent,
              isTablet && styles.filtrosContentTablet,
            ]}
          >
            {FILTROS.map((filtro) => {
              const activo = filtroActivo === filtro.id;
              return (
                <TouchableOpacity
                  key={filtro.id}
                  style={[
                    styles.filtroChip,
                    isSmallPhone && styles.filtroChipSmall,
                    activo && styles.filtroChipActivo,
                  ]}
                  onPress={() => setFiltroActivo(filtro.id)}
                >
                  <Text style={[styles.filtroText, activo && styles.filtroTextActivo]}>
                    {filtro.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* LISTA DE MOVIMIENTOS */}
        <FlatList
          data={movimientosFiltrados}
          keyExtractor={(item) => item.id}
          renderItem={renderMovimiento}
          contentContainerStyle={[
            styles.listaContainer,
            isSmallPhone && styles.listaContainerSmall,
            isTablet && styles.listaContainerTablet,
          ]}
          showsVerticalScrollIndicator={false}
        />
      </View>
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
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerSmall: {
    paddingHorizontal: 8,
  },
  backButton: {
    padding: 4,
  },
  backButtonSmall: {
    paddingHorizontal: 2,
  },
  headerSpacer: {
    width: 32,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerTitleSmall: {
    fontSize: 16,
  },
  body: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  filtrosContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E4E7EC',
  },
  filtrosContent: {
    minWidth: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  filtrosContentTablet: {
    justifyContent: 'flex-start',
    minWidth: '100%',
  },
  filtroChip: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F2F4F7',
  },
  filtroChipSmall: {
    paddingHorizontal: 12,
  },
  filtroChipActivo: {
    backgroundColor: '#6E365C',
  },
  filtroText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#68768A',
  },
  filtroTextActivo: {
    color: '#FFFFFF',
  },
  listaContainer: {
    padding: 16,
    paddingBottom: 30,
    gap: 12,
  },
  listaContainerSmall: {
    paddingHorizontal: 10,
  },
  listaContainerTablet: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  cardShadow: {
    elevation: 2,
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
  },
  cardSmall: {
    padding: 10,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconContainerSmall: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 8,
  },
  infoContainer: {
    flex: 1,
    minWidth: 0,
  },
  titulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#101828',
  },
  tituloSmall: {
    fontSize: 13,
  },
  fecha: {
    fontSize: 12,
    color: '#68768A',
    marginTop: 2,
  },
  monto: {
    flexShrink: 0,
    maxWidth: 110,
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '700',
  },
  montoSmall: {
    maxWidth: 96,
    fontSize: 13,
  },
});