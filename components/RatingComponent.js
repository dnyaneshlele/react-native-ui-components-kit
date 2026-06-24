import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function RatingScreen() {
  const [rating, setRating] = useState(0);

  const getRatingText = () => {
    switch (rating) {
      case 1:
        return '😞 Poor';
      case 2:
        return '😐 Average';
      case 3:
        return '🙂 Good';
      case 4:
        return '😊 Very Good';
      case 5:
        return '🤩 Excellent';
      default:
        return 'Tap a star to rate';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          Rate Our Service
        </Text>

        <Text style={styles.subtitle}>
          Your feedback helps us improve
        </Text>

        <View style={styles.starContainer}>
          {[1, 2, 3, 4, 5].map(star => (
            <TouchableOpacity
              key={star}
              onPress={() => setRating(star)}
            >
              <Text style={styles.star}>
                {star <= rating ? '⭐' : '☆'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.ratingBox}>
          <Text style={styles.ratingNumber}>
            {rating}/5
          </Text>
        </View>

        <Text style={styles.ratingText}>
          {getRatingText()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },

  subtitle: {
    marginTop: 8,
    color: '#666',
    fontSize: 15,
    marginBottom: 30,
  },

  starContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  star: {
    fontSize: 48,
    marginHorizontal: 4,
  },

  ratingBox: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 25,
    marginBottom: 15,
  },

  ratingNumber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  ratingText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
});