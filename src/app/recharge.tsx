import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MONTOS = [50, 100, 200, 500];

const COLORES_TARJETA = [
  'rgb(240, 166, 135)',
  'rgba(203, 115, 71, 0.85)',
  'rgb(4, 34, 122)',
] as const;

export default function RechargeScreen() {
  const router = useRouter();

  const [saldo, setSaldo] = useState(150);
  const [monto, setMonto] = useState(100);
  const [montoPersonalizado, setMontoPersonalizado] = useState('');

  const montoFinal = montoPersonalizado.trim()
    ? Number(montoPersonalizado.replace(',', '.'))
    : monto;

  const formatoRD = (valor: number) => `RD$${valor.toFixed(2)}`;

  const confirmarRecarga = () => {
    if (!Number.isFinite(montoFinal) || montoFinal <= 0) {
      Alert.alert('Monto incorrecto', 'Selecciona o introduce un monto válido.');
      return;
    }

    Alert.alert(
      'Confirmar recarga',
      `¿Deseas recargar ${formatoRD(montoFinal)}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => {
            setSaldo((anterior) => anterior + montoFinal);
            setMontoPersonalizado('');
            setMonto(100);

            Alert.alert(
              'Recarga exitosa',
              `Se agregaron ${formatoRD(montoFinal)} a tu tarjeta.`
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityLabel="Volver"
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Recargas</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Tarjeta del Metro */}
        <LinearGradient
          colors={COLORES_TARJETA}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.metroCard}
        >
          <View style={styles.mascotWrapper} pointerEvents="none">
            <Image
              source={require('@/assets/images/colibre.png')}
              style={styles.mascotImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.cardTop}>
            <View style={styles.logoRow}>
              <MaterialCommunityIcons
                name="subway-variant"
                size={36}
                color="#FFFFFF"
              />

              <View>
                <Text style={styles.brand}>METRO</Text>
                <Text style={styles.subBrand}>SANTO DOMINGO</Text>
              </View>
            </View>

            <MaterialCommunityIcons
              name="contactless-payment"
              size={32}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.cardBottom}>
            <Text style={styles.cardText}>
              Juegos EE.UU. y del Caribe 2026
            </Text>
            <Text style={styles.cardFooter}>TARJETA DEL METRO</Text>
          </View>
        </LinearGradient>

        {/* Saldo */}
        <View style={styles.panel}>
          <Text style={styles.label}>Saldo disponible</Text>
          <Text style={styles.balance}>{formatoRD(saldo)}</Text>
        </View>

        {/* Selección de monto */}
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>Selecciona un monto</Text>

          <View style={styles.amountGrid}>
            {MONTOS.map((valor) => {
              const activo =
                monto === valor && montoPersonalizado.trim() === '';

              return (
                <TouchableOpacity
                  key={valor}
                  style={[
                    styles.amountOption,
                    activo && styles.amountSelected,
                  ]}
                  onPress={() => {
                    setMonto(valor);
                    setMontoPersonalizado('');
                  }}
                >
                  <Text
                    style={[
                      styles.amountText,
                      activo && styles.amountTextSelected,
                    ]}
                  >
                    RD${valor}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.inputLabel}>Otro monto</Text>

          <TextInput
            style={styles.input}
            placeholder="Ej. 250"
            placeholderTextColor="#94A3B8"
            keyboardType="decimal-pad"
            value={montoPersonalizado}
            onChangeText={setMontoPersonalizado}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={confirmarRecarga}
            activeOpacity={0.85}
          >
            <Ionicons name="flash" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Recargar tarjeta</Text>
          </TouchableOpacity>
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
  backButton: {
    width: 32,
    padding: 4,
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
  scroll: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  metroCard: {
    minHeight: 210,
    borderRadius: 20,
    padding: 22,
    justifyContent: 'space-between',
    overflow: 'hidden',
    elevation: 5,
  },
  mascotWrapper: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '55%',
  },
  mascotImage: {
    width: '100%',
    height: '100%',
    opacity: 0.85,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 2,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
  subBrand: {
    color: '#D0DDF5',
    fontSize: 10,
    fontWeight: '700',
  },
  cardBottom: {
    zIndex: 2,
  },
  cardText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  cardFooter: {
    color: '#D0DDF5',
    fontSize: 10,
    letterSpacing: 1.5,
    marginTop: 4,
  },
  panel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    color: '#68768A',
    fontWeight: '600',
    textAlign: 'center',
  },
  balance: {
    fontSize: 34,
    fontWeight: '800',
    color: '#101828',
    textAlign: 'center',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 16,
  },
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  amountOption: {
    flexGrow: 1,
    flexBasis: '45%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  amountSelected: {
    borderColor: '#6E365C',
    backgroundColor: '#F5EAF1',
  },
  amountText: {
    color: '#344054',
    fontWeight: '600',
  },
  amountTextSelected: {
    color: '#6E365C',
    fontWeight: '800',
  },
  inputLabel: {
    marginTop: 18,
    marginBottom: 8,
    color: '#344054',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#101828',
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#6E365C',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});