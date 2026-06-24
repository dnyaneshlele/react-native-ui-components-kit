import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
} from 'react-native';

export default function ThemeScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const theme = {
    backgroundColor: isDarkMode ? '#121212' : '#F5F7FA',
    cardColor: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    textColor: isDarkMode ? '#FFFFFF' : '#000000',
    subTextColor: isDarkMode ? '#CCCCCC' : '#666666',
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundColor,
        },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.cardColor,
          },
        ]}
      >
        <Text
          style={[
            styles.heading,
            {
              color: theme.textColor,
            },
          ]}
        >
          Settings
        </Text>

        <View style={styles.row}>
          <Text
            style={[
              styles.label,
              {
                color: theme.textColor,
              },
            ]}
          >
            Dark Mode
          </Text>

          <Switch
            value={isDarkMode}
            onValueChange={() =>
              setIsDarkMode(!isDarkMode)
            }
          />
        </View>

        <View style={styles.themeInfo}>
          <Text
            style={[
              styles.themeTitle,
              {
                color: theme.subTextColor,
              },
            ]}
          >
            Current Theme
          </Text>

          <Text
            style={[
              styles.themeValue,
              {
                color: theme.textColor,
              },
            ]}
          >
            {isDarkMode
              ? 'Dark Mode'
              : 'Light Mode'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    borderRadius: 20,
    padding: 25,
    elevation: 5,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    fontSize: 18,
    fontWeight: '600',
  },

  themeInfo: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#DDDDDD',
  },

  themeTitle: {
    fontSize: 14,
  },

  themeValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
});