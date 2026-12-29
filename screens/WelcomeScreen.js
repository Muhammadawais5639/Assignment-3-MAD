import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import CustomButton from '../components/CustomButton';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Say hello to your new app
      </Text>

      <CustomButton
        title="Log In"
        onPress={() => navigation.navigate('SignIn')}
      />

      <CustomButton
        title="Sign Up"
        outline
        onPress={() => navigation.navigate('SignUp')}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },

  title: {
    fontSize: 26,
    color: '#FF4D67',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 30,
  },
});