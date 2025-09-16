import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import { supabase } from '../services/supabase';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signUp = async () => {
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) { Alert.alert('Error', error.message); return; }
      Alert.alert('Success', 'Check your email for confirmation (if enabled).');
    } catch (err) {
      Alert.alert('Error', String(err));
    }
  };

  const signIn = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { Alert.alert('Sign in error', error.message); return; }
    } catch (err) {
      Alert.alert('Error', String(err));
    }
  };

  return (
    <View style={{padding:16}}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{borderWidth:1,marginBottom:8,padding:8}} />
      <Text>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={{borderWidth:1,marginBottom:12,padding:8}} />
      <Button title="Sign In" onPress={signIn} />
      <View style={{height:8}} />
      <Button title="Sign Up" onPress={signUp} />
    </View>
  );
}
