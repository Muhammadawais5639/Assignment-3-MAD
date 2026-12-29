import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';

export default function SignInScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const openHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    openHome();
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Sign In</Text>

      <CustomInput
        placeholder="Email or phone number"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <CustomInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton
        title="Log In"
        onPress={handleLogin}
      />

      <Text style={styles.or}>OR</Text>

      <CustomButton
        title="Login with Facebook"
        facebook
        onPress={openHome}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: 'white',
  },

  title: {
    fontSize: 26,
    color: '#FF4D67',
    fontWeight: 'bold',
    marginBottom: 25,
  },

  or: {
    textAlign: 'center',
    marginVertical: 15,
  },
});