import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function OTPInputScreen() {
  const [otp, setOtp] = useState(['', '', '', '']);

  const input1 = useRef(null);
  const input2 = useRef(null);
  const input3 = useRef(null);
  const input4 = useRef(null);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index === 0) input2.current.focus();
    if (value && index === 1) input3.current.focus();
    if (value && index === 2) input4.current.focus();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        OTP Verification
      </Text>

      <Text style={styles.subtitle}>
        Enter the 4-digit verification code
      </Text>

      <View style={styles.otpContainer}>
        <TextInput
          ref={input1}
          style={styles.input}
          maxLength={1}
          keyboardType="number-pad"
          onChangeText={(text) =>
            handleChange(text, 0)
          }
        />

        <TextInput
          ref={input2}
          style={styles.input}
          maxLength={1}
          keyboardType="number-pad"
          onChangeText={(text) =>
            handleChange(text, 1)
          }
        />

        <TextInput
          ref={input3}
          style={styles.input}
          maxLength={1}
          keyboardType="number-pad"
          onChangeText={(text) =>
            handleChange(text, 2)
          }
        />

        <TextInput
          ref={input4}
          style={styles.input}
          maxLength={1}
          keyboardType="number-pad"
          onChangeText={(text) =>
            handleChange(text, 3)
          }
        />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Verify OTP
        </Text>
      </TouchableOpacity>

      <Text style={styles.preview}>
        OTP: {otp.join('')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    color: '#666',
    marginBottom: 30,
  },

  otpContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },

  input: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    backgroundColor: '#FFF',
  },

  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  preview: {
    marginTop: 25,
    fontSize: 16,
    fontWeight: '600',
  },
});