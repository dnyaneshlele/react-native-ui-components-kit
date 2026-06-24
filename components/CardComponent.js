import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function CardScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            AC
          </Text>
        </View>

        <Text style={styles.name}>
          Alex Carter
        </Text>

        <Text style={styles.designation}>
          Senior React Native Developer
        </Text>

        <View style={styles.infoContainer}>
          <Text style={styles.info}>
            📧 alex.carter@example.com
          </Text>

          <Text style={styles.info}>
            📞 +1 123456789
          </Text>

          <Text style={styles.info}>
            🏢 Engineering Department
          </Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>
            View Profile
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

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    elevation: 5,
    alignItems: 'center',
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  designation: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    marginBottom: 20,
  },

  infoContainer: {
    width: '100%',
    marginBottom: 25,
  },

  info: {
    fontSize: 16,
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#007AFF',
    width: '100%',
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});