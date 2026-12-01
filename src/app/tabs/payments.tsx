import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PAYMENT_OPTIONS = [
  {
    id: 'metro',
    label: 'Pagar Servicio Metro',
    icon: 'train',
    iconType: 'material',
    iconColor: '#6E365C',
    bgColor: '#F6EEF3',
  },
  {
    id: 'basicos',
    label: 'Pagar Servicios Básicos',
    icon: 'star',
    iconType: 'ionicon',
    iconColor: '#D97706',
    bgColor: '#FEF3C7',
  },
  {
    id: 'otros',
    label: 'Pagar Otros Servicios',
    icon: 'receipt-outline',
    iconType: 'ionicon',
    iconColor: '#04227A',
    bgColor: '#EEF3FA',
  },
] as const;

export default function PaymentsScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [selectedService, setSelectedService] = useState<string>('metro');

  const isSmall = width < 360;
  const isTablet = width >= 768;

  const handleContinue = () => {
    // Aquí puedes navegar al detalle del pago seleccionado
    console.log('Continuar con el pago de:', selectedService);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" />

      {/* ENCABEZADO */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityLabel="Volver atrás"
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Pagos</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            padding: isSmall ? 16 : 24,
            maxWidth: isTablet ? 700 : undefined,
          },
        ]}
      >
        {/* ILUSTRACIÓN DE TARJETA CON ESCUDO DE SEGURIDAD */}
        <View style={styles.illustrationContainer}>
          <View style={styles.blueCard}>
            <View style={styles.cardStripe} />
            <View style={styles.cardChip} />
          </View>

          <View style={styles.shieldBadge}>
            <Ionicons name="shield-checkmark" size={26} color="#FFFFFF" />
          </View>
        </View>

        {/* TÍTULO DESCRIPTIVO */}
        <Text style={styles.subtitle}>
          Realiza tus pagos de forma{'\n'}rápida y segura
        </Text>

        {/* LISTA DE OPCIONES DE PAGO */}
        <View style={styles.optionsContainer}>
          {PAYMENT_OPTIONS.map((item) => {
            const isSelected = selectedService === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.optionCard,
                  styles.cardShadow,
                  isSelected && styles.optionCardSelected,
                ]}
                onPress={() => setSelectedService(item.id)}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.iconWrapper,
                    { backgroundColor: item.bgColor },
                  ]}
                >
                  {item.iconType === 'material' ? (
                    <MaterialCommunityIcons
                      name={item.icon}
                      size={22}
                      color={item.iconColor}
                    />
                  ) : (
                    <Ionicons
                      name={item.icon}
                      size={22}
                      color={item.iconColor}
                    />
                  )}
                </View>

                <Text
                  style={[
                    styles.optionLabel,
                    isSelected && styles.optionLabelSelected,
                  ]}
                >
                  {item.label}
                </Text>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={isSelected ? '#6E365C' : '#98A2B3'}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* BOTÓN CONTINUAR */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Ionicons name="card-outline" size={20} color="#FFFFFF" />
          <Text style={styles.continueButtonText}>Continuar</Text>
        </TouchableOpacity>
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
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 32,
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
  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 20,
    position: 'relative',
    alignSelf: 'center',
    width: 140,
    height: 95,
  },
  blueCard: {
    width: 118,
    height: 76,
    backgroundColor: '#04227A',
    borderRadius: 12,
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#04227A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  cardStripe: {
    position: 'absolute',
    top: 14,
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: '#1E40AF',
  },
  cardChip: {
    width: 22,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#F0A687',
    marginLeft: 14,
    marginTop: 22,
  },
  shieldBadge: {
    position: 'absolute',
    bottom: 2,
    right: 6,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#12B76A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#F4F6F9',
    elevation: 5,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
    lineHeight: 22,
    marginBottom: 24,
  },
  optionsContainer: {
    gap: 12,
  },
  cardShadow: {
    elevation: 2,
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  optionCardSelected: {
    borderColor: '#6E365C',
    backgroundColor: '#FDF9FB',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#344054',
  },
  optionLabelSelected: {
    color: '#6E365C',
    fontWeight: '700',
  },
  continueButton: {
    backgroundColor: '#6E365C',
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 32,
    elevation: 3,
    shadowColor: '#6E365C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});