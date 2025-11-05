import Input from '@/components/ui/input';
import { Colors } from '@/contants/colors';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const router = useRouter()

  function OnClick() {
    router.push('/dashboard')
  }

function OnSignup(){
  router.push('/signup')
}

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>Login</Text>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your account</Text>
      </View>

      <View style={styles.formContainer}>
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
          }}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={OnSignup}
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 4
          }}
        >
          <Text style={{
            fontSize: 12,
            fontWeight: 400,
          }}>Don't have an account?</Text>
          <Text style={{
            fontSize: 16,
            fontWeight: 400,
            color: Colors.primary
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