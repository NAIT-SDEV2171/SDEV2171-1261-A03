import { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Device from 'expo-device';
import * as ImagePicker from 'expo-image-picker';

export function PhotoField({ label, uri, onChange }) {
  const [errorMessage, setErrorMessage] = useState('');

  async function takePhoto() {
    setErrorMessage('');

    // The iOS Simulator has no camera, and opening it there can crash the app instead of throwing an error.
    if (Platform.OS === 'ios' && !Device.isDevice) {
      setErrorMessage('The iOS Simulator has no camera. Test the camera on a phone or the Android emulator.');
      return;
    }

    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setErrorMessage('Camera access was denied.');
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 });

      // Closing the camera without taking a photo isn't an error. Keep whatever photo was there.
      if (!result.canceled) {
        onChange(result.assets[0].uri);
      }
    } catch (error) {
      // For example, an Android emulator with its camera turned off.
      setErrorMessage(`The camera couldn't open: ${error.message}`);
    }
  }

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      {uri ? (
        <Image source={{ uri }} style={styles.preview} />
      ) : (
        <View style={[styles.preview, styles.empty]}>
          <Text style={styles.emptyText}>No photo yet</Text>
        </View>
      )}

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonLabel}>{uri ? 'Retake photo' : 'Take photo'}</Text>
        </Pressable>

        {uri && (
          <Pressable style={styles.secondaryButton} onPress={() => onChange(null)}>
            <Text style={styles.secondaryButtonLabel}>Remove</Text>
          </Pressable>
        )}
      </View>

      {errorMessage !== '' && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 8 },
  label: { fontSize: 14, fontWeight: '700', color: '#4d3214' },
  preview: { width: '100%', maxWidth: 360, aspectRatio: 4 / 3, borderRadius: 12, backgroundColor: '#ece2d1' },
  empty: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#d2c4b5', borderStyle: 'dashed' },
  emptyText: { fontSize: 14, color: '#8a7666' },
  row: { flexDirection: 'row', gap: 10 },
  button: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#8c5d35' },
  buttonLabel: { fontSize: 14, fontWeight: '700', color: '#fffdfb' },
  secondaryButton: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#ece2d1' },
  secondaryButtonLabel: { fontSize: 14, fontWeight: '700', color: '#4d3214' },
  errorText: { fontSize: 13, color: '#b4533a' },
});
