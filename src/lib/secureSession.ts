import * as SecureStore from 'expo-secure-store';
import {
  AESEncryptionKey,
  AESKeySize,
  AESSealedData,
  aesDecryptAsync,
  aesEncryptAsync,
} from 'expo-crypto';
import { SQLiteStorage } from 'expo-sqlite/kv-store';

const db = new SQLiteStorage('auth-v1.db');
const keyName = 'forme.session.key';
const options = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };
async function key(create: boolean) {
  const stored = await SecureStore.getItemAsync(keyName, options);
  if (stored) return AESEncryptionKey.import(stored, 'base64');
  if (!create) return null;
  const generated = await AESEncryptionKey.generate(AESKeySize.AES256);
  await SecureStore.setItemAsync(keyName, await generated.encoded('base64'), options);
  return generated;
}
export const secureSession = {
  async getItem(name: string) {
    const encrypted = await db.getItemAsync(name);
    if (!encrypted) return null;
    const secret = await key(false);
    if (!secret) return null;
    try {
      const bytes = await aesDecryptAsync(AESSealedData.fromCombined(encrypted), secret);
      return new TextDecoder().decode(bytes);
    } catch {
      await db.removeItemAsync(name);
      return null;
    }
  },
  async setItem(name: string, value: string) {
    const secret = await key(true);
    if (!secret) throw Error('Unlock your device to continue.');
    const sealed = await aesEncryptAsync(new TextEncoder().encode(value), secret);
    await db.setItemAsync(name, await sealed.combined('base64'));
  },
  async removeItem(name: string) {
    await db.removeItemAsync(name);
  },
};
export async function forgetSession() {
  await db.clearAsync();
  await SecureStore.deleteItemAsync(keyName, options);
  await SecureStore.deleteItemAsync('forme.pending');
  await SecureStore.deleteItemAsync('forme.recovery');
}
