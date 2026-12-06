import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresIn, setExpiresIn] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      // ВОТ ЗДЕСЬ БЫЛА ОШИБКА (исправлено на getIdToken)
      user.getIdToken().then((token) => {
        const payload = decodeTokenPayload(token);
        const minutes = Math.round((payload.exp * 1000 - Date.now()) / 60000);
        setExpiresIn(minutes);
      });
    }
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.center}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {expiresIn !== null && (
        <Text style={styles.tokenText}>Token expires in {expiresIn} min</Text>
      )}
      <Pressable style={styles.signOutButton} onPress={signOutUser}>
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFCBDB', padding: 20 },
  text: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  tokenText: { fontSize: 14, color: '#666', marginBottom: 20 },
  signOutButton: { backgroundColor: '#333', padding: 14, borderRadius: 8, minHeight: 44, justifyContent: 'center' },
  signOutText: { color: '#fff', fontWeight: 'bold' }
});