import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function AccordionScreen() {
  const [expanded, setExpanded] = useState(null);

  const accordionData = [
    {
      id: 1,
      title: 'Employee Details',
      content:
        'Name: Alex Carter\nAge: 28\nRole: Software Engineer',
    },
    {
      id: 2,
      title: 'Department Details',
      content:
        'Department: Mobile Development\nLocation: Tokyo Office',
    },
    {
      id: 3,
      title: 'Salary Details',
      content:
        'Salary: ₹8,50,000\nBonus Eligible: Yes',
    },
  ];

  const toggleAccordion = id => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      <Text style={styles.heading}>
        Employee Information
      </Text>

      {accordionData.map(item => (
        <View key={item.id} style={styles.card}>
          <TouchableOpacity
            style={styles.header}
            onPress={() => toggleAccordion(item.id)}
          >
            <Text style={styles.title}>
              {expanded === item.id ? '▼' : '▶'}{' '}
              {item.title}
            </Text>
          </TouchableOpacity>

          {expanded === item.id && (
            <View style={styles.content}>
              <Text style={styles.contentText}>
                {item.content}
              </Text>
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
    overflow: 'hidden',
  },

  header: {
    padding: 18,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
  },

  content: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    padding: 18,
    backgroundColor: '#FAFAFA',
  },

  contentText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
  },
});