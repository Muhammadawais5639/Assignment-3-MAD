import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export default function CustomButton({
  title,
  onPress,
  outline = false,
  facebook = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        outline && styles.outline,
        facebook && styles.facebook,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.text,
          outline && styles.outlineText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF4D67',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 8,
  },
  outline: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#FF4D67',
  },
  facebook: {
    backgroundColor: '#4267B2',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  outlineText: {
    color: '#FF4D67',
  },
});