
import { Colors } from '@/contants/colors';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
type Input = TextInputProps &{

}
export default function Input({...props}) {
  const [isFocused, setFocused] = useState(false)
  return (
    <View style={[styles.inputContainer,
      {
        borderColor : isFocused ? Colors.primary : 'gray'
      }
    ]}>
      <TextInput
        style={styles.textInput}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center'
  },
  textInput: {
    height: 36,
    borderColor: 'transparent',
    borderWidth: 1,
    padding: 6,
    width: '100%'
  },
});