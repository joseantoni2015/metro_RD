import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, type ComponentProps } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type IconName = ComponentProps<typeof Ionicons>['name'];
type Panel = 'perfil' | 'tarjetas' | 'pagos' | 'config' | 'ayuda';

const PRIMARIO = '#6E365C';
const HEADER_BG = '#B35365';
const FONDO_SUAVE = '#F6EEF3';

export default function PerfilScreen() {
  const router = useRouter();

  const [nombre, setNombre] = useState('José García');
  const [correo, setCorreo] = useState('usuario@correo.com');
  const [panel, setPanel] = useState<Panel | null>(null);
  const [notificaciones, setNotificaciones] = useState(true);
  const [modoOscuro, setModoOscuro] = useState(false);

  const abrir = (p: Panel) => setPanel(p);

  const confirmarSalida = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Deseas salir de tu cuenta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Salir',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Sesión',
              'Conecta esta opción con tu sistema de inicio de sesión.'
            );
          },
        },
      ]
    );
  };

  const opcion = (
    icono: IconName,
    titulo: string,
    accion: () => void,
    color = PRIMARIO
  ) => (
    <TouchableOpacity
      style={styles.fila}
      onPress={accion}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.iconoCaja,
          { backgroundColor: color === PRIMARIO ? FONDO_SUAVE : color + '15' },
        ]}
      >
        <Ionicons name={icono} size={23} color={color} />
      </View>
      <Text style={[styles.filaTexto, color !== PRIMARIO && { color }]}>
        {titulo}
      </Text>
      <Ionicons name="chevron-forward" size={19} color="#98A2B3" />
    </TouchableOpacity>
  );

  const titulos: Record<Panel, string> = {
    perfil: 'Editar perfil',
    tarjetas: 'Mis tarjetas',
    pagos: 'Métodos de pago',
    config: 'Configuración',
    ayuda: 'Ayuda y soporte',
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBtn}
        >
          <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Mi Perfil</Text>

        <View style={styles.headerBtn}>
          <Ionicons name="settings-outline" size={23} color="#FFFFFF" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.contenido}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={[styles.perfil, styles.cardShadow]}
          onPress={() => abrir('perfil')}
          activeOpacity={0.8}
        >
          <View style={styles.avatar}>
            <Ionicons name="person" size={39} color={PRIMARIO} />
          </View>

          <View style={styles.flex}>
            <Text style={styles.nombre}>{nombre}</Text>
            <Text style={styles.correo}>{correo}</Text>
          </View>

          <Ionicons name="create-outline" size={21} color={PRIMARIO} />
        </TouchableOpacity>

        <Text style={styles.seccion}>Mi cuenta</Text>

        <View style={[styles.menu, styles.cardShadow]}>
          {opcion('card-outline', 'Mis tarjetas', () => abrir('tarjetas'))}

          <View style={styles.linea} />

          <View style={styles.fila}>
            <View style={styles.iconoCaja}>
              <Ionicons
                name="notifications-outline"
                size={23}
                color={PRIMARIO}
              />
            </View>
            <Text style={styles.filaTexto}>Notificaciones</Text>
            <Switch
              value={notificaciones}
              onValueChange={setNotificaciones}
              trackColor={{ false: '#CBD5E1', true: '#D6A6C4' }}
              thumbColor={notificaciones ? PRIMARIO : '#F8FAFC'}
            />
          </View>

          <View style={styles.linea} />

          {opcion('wallet-outline', 'Métodos de pago', () => abrir('pagos'))}
        </View>

        <Text style={styles.seccion}>Preferencias</Text>

        <View style={[styles.menu, styles.cardShadow]}>
          {opcion('settings-outline', 'Configuración', () => abrir('config'))}
          <View style={styles.linea} />
          {opcion('help-circle-outline', 'Ayuda y soporte', () => abrir('ayuda'))}
          <View style={styles.linea} />
          {opcion('log-out-outline', 'Cerrar sesión', confirmarSalida, '#D33B3B')}
        </View>

        <Text style={styles.pie}>Metro Santo Domingo</Text>
      </ScrollView>

      <Modal
        visible={panel !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setPanel(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>
                {panel ? titulos[panel] : ''}
              </Text>
              <TouchableOpacity onPress={() => setPanel(null)}>
                <Ionicons name="close-circle" size={29} color="#68768A" />
              </TouchableOpacity>
            </View>

            {panel === 'perfil' && (
              <>
                <Text style={styles.label}>Nombre</Text>
                <TextInput
                  style={styles.input}
                  value={nombre}
                  onChangeText={setNombre}
                />
                <Text style={styles.label}>Correo electrónico</Text>
                <TextInput
                  style={styles.input}
                  value={correo}
                  onChangeText={setCorreo}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </>
            )}

            {panel === 'tarjetas' && (
              <Text style={styles.detalle}>
                Aquí podrás consultar la tarjeta Metro y su saldo.
                Conecta esta sección con la pantalla Tarjeta.
              </Text>
            )}

            {panel === 'pagos' && (
              <Text style={styles.detalle}>
                Aquí podrás gestionar los métodos de pago disponibles.
              </Text>
            )}

            {panel === 'config' && (
              <View style={styles.fila}>
                <Ionicons name="moon-outline" size={23} color={PRIMARIO} />
                <Text style={styles.filaTexto}>Modo oscuro</Text>
                <Switch
                  value={modoOscuro}
                  onValueChange={setModoOscuro}
                  trackColor={{ false: '#CBD5E1', true: '#D6A6C4' }}
                  thumbColor={modoOscuro ? PRIMARIO : '#F8FAFC'}
                />
              </View>
            )}

            {panel === 'ayuda' && (
              <Text style={styles.detalle}>
                Consulta las instrucciones de uso de la tarjeta,
                recargas, pagos y seguimiento del Metro.
              </Text>
            )}

            <TouchableOpacity
              style={styles.boton}
              onPress={() => setPanel(null)}
            >
              <Text style={styles.botonTexto}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: PRIMARIO,
  },
  header: {
    backgroundColor: HEADER_BG,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerBtn: {
    width: 32,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  contenido: {
    flexGrow: 1,
    backgroundColor: '#F4F6F9',
    padding: 16,
    paddingBottom: 28,
  },
  cardShadow: {
    elevation: 2,
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  perfil: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: FONDO_SUAVE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: {
    flex: 1,
  },
  nombre: {
    fontSize: 18,
    fontWeight: '700',
    color: '#101828',
  },
  correo: {
    fontSize: 13,
    color: '#68768A',
    marginTop: 4,
  },
  seccion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#344054',
    marginTop: 22,
    marginBottom: 9,
  },
  menu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  fila: {
    minHeight: 57,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 12,
  },
  iconoCaja: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: FONDO_SUAVE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filaTexto: {
    flex: 1,
    color: '#101828',
    fontSize: 15,
    fontWeight: '600',
  },
  linea: {
    height: 1,
    backgroundColor: '#F2F4F7',
    marginLeft: 62,
  },
  pie: {
    textAlign: 'center',
    color: '#68768A',
    fontSize: 12,
    marginTop: 24,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(16, 24, 40, 0.45)',
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: '700',
    color: PRIMARIO,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344054',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    color: '#101828',
  },
  detalle: {
    color: '#344054',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 16,
  },
  boton: {
    backgroundColor: PRIMARIO,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});