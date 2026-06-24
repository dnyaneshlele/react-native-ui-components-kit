import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ToastScreen() {
  const [toast, setToast] = useState(null);

  const showSuccessToast = () => {
    setToast({
      type: 'success',
      message: 'Payment Successful',
    });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const showErrorToast = () => {
    setToast({
      type: 'error',
      message: 'Payment Failed',
    });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <View style={styles.container}>
      {toast && (
        <View
          style={[
            styles.toast,
            toast.type === 'success'
              ? styles.successToast
              : styles.errorToast,
          ]}
        >
          <Text style={styles.toastText}>
            {toast.type === 'success'
              ? '✅ '
              : '❌ '}
            {toast.message}
          </Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.heading}>
          Payment Portal
        </Text>

        <Text style={styles.amount}>
          Amount: ₹999
        </Text>

        <TouchableOpacity
          style={styles.successButton}
          onPress={showSuccessToast}
        >
          <Text style={styles.buttonText}>
            Successful Payment
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.errorButton}
          onPress={showErrorToast}
        >
          <Text style={styles.buttonText}>
            Failed Payment
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    padding: 20,
  },

  toast: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    padding: 15,
    borderRadius: 10,
    zIndex: 1000,
    elevation: 10,
  },

  successToast: {
    backgroundColor: '#4CAF50',
  },

  errorToast: {
    backgroundColor: '#F44336',
  },

  toastText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    elevation: 4,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  amount: {
    textAlign: 'center',
    fontSize: 20,
    marginBottom: 30,
    fontWeight: '600',
  },

  successButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  errorButton: {
    backgroundColor: '#F44336',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});