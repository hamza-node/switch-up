import Input from '@/components/ui/input';
import { Colors } from '@/contants/colors';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const router = useRouter()

  function OnClick() {
    router.push('/')
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Signup</Text>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to your account</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={{ gap: 4 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 500
          }}>User Name</Text>
          <Input
            placeholder='Enter your full name'
          />
        </View>
        <View style={{ gap: 4 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 500
          }}>Email</Text>
          <Input
            placeholder='Enter your email'
          />
        </View>
        <View style={{ gap: 4 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 500
          }}>Phone Number</Text>
          <Input
            placeholder='+923000000000'
          />
        </View>
        <View style={{ gap: 4 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 500
          }}>CNIC</Text>
          <Input
            placeholder='00000-0000000-0'
          />
        </View>

        <View style={{ gap: 4 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 500
          }}>Password</Text>
          <Input
            placeholder='Enter your password'
            secureTextEntry={true}
          />
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={OnClick}
        >
          <Text style={{
            fontSize: 16,
            fontWeight: 500,
            color: 'white'
          }}>Signup</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoText: {
    marginBottom: 12,
    fontSize: 36,
    fontWeight: '800'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
  },
  formContainer: {
    width: '100%',
    gap: 16,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12
  }
});