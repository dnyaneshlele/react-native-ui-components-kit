import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function SearchBarScreen() {
const employees = [
  {
    id: '1',
    name: 'Alex Carter',
    email: 'alex.carter@example.com',
  },
  {
    id: '2',
    name: 'Jordan Blake',
    email: 'jordan.blake@example.com',
  },
  {
    id: '3',
    name: 'Taylor Morgan',
    email: 'taylor.morgan@example.com',
  },
  {
    id: '4',
    name: 'Casey Parker',
    email: 'casey.parker@example.com',
  },
  {
    id: '5',
    name: 'Riley Anderson',
    email: 'riley.anderson@example.com',
  },
  {
    id: '6',
    name: 'Sam Bennett',
    email: 'sam.bennett@example.com',
  },
  {
    id: '7',
    name: 'Jamie Cooper',
    email: 'jamie.cooper@example.com',
  },
  {
    id: '8',
    name: 'Avery Mitchell',
    email: 'avery.mitchell@example.com',
  },
];

  const [searchText, setSearchText] = useState('');

  const filteredEmployees = employees.filter(item =>
    item.name
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const renderEmployee = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>
        👤 {item.name}
      </Text>

      <Text style={styles.email}>
        📧 {item.email}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Employee Directory
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Search Employee"
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={filteredEmployees}
        keyExtractor={item => item.id}
        renderItem={renderEmployee}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 20,
    elevation: 3,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
  },

  email: {
    marginTop: 5,
    color: '#666',
    fontSize: 14,
  },
});