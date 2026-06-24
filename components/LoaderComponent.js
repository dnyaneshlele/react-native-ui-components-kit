import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function LoaderScreen() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer;

    if (loading) {
      timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setLoading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 500);
    }

    return () => clearInterval(timer);
  }, [loading]);

  const startUpload = () => {
    setProgress(0);
    setLoading(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>
          Upload Resume
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={startUpload}
        >
          <Text style={styles.buttonText}>
            Upload File
          </Text>
        </TouchableOpacity>

        {loading && (
          <View style={styles.loaderContainer}>
            <ActivityIndicator
              size="large"
            />

            <Text style={styles.uploading}>
              Uploading...
            </Text>

            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${progress}%`,
                  },
                ]}
              />
            </View>

            <Text style={styles.progressText}>
              {progress}%
            </Text>

            <Text style={styles.waitText}>
              Please wait while your file is
              being uploaded
            </Text>
          </View>
        )}

        {!loading && progress === 100 && (
          <Text style={styles.success}>
            ✅ Upload Completed Successfully
          </Text>
        )}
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
    padding: 20,
    borderRadius: 15,
    elevation: 4,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },

  loaderContainer: {
    marginTop: 30,
    alignItems: 'center',
  },

  uploading: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: '600',
  },

  progressBackground: {
    width: '100%',
    height: 10,
    backgroundColor: '#E5E5E5',
    borderRadius: 20,
    marginTop: 20,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
  },

  progressText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },

  waitText: {
    marginTop: 10,
    textAlign: 'center',
    color: '#666',
  },

  success: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
  },
});