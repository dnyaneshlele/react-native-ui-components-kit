import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function DropdownScreen() {
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const departments = [
    'Information Technology',
    'Human Resources',
    'Finance',
    'Marketing',
    'Sales',
    'Operations',
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.option}
      onPress={() => {
        setSelectedDepartment(item);
        setModalVisible(false);
      }}
    >
      <Text style={styles.optionText}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>
          Employee Department
        </Text>

        <Text style={styles.label}>
          Select Department
        </Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.dropdownText}>
            {selectedDepartment || 'Choose Department'}
          </Text>

          <Text style={styles.arrow}>
            ▼
          </Text>
        </TouchableOpacity>

        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>
            Selected Department
          </Text>

          <Text style={styles.resultValue}>
            {selectedDepartment || 'None Selected'}
          </Text>
        </View>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Select Department
            </Text>

            <FlatList
              data={departments}
              keyExtractor={(item) => item}
              renderItem={renderItem}
            />

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    borderRadius: 15,
    padding: 20,
    elevation: 4,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#DADADA',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dropdownText: {
    fontSize: 16,
  },

  arrow: {
    fontSize: 16,
  },

  resultContainer: {
    marginTop: 25,
    backgroundColor: '#F7F9FC',
    padding: 15,
    borderRadius: 10,
  },

  resultLabel: {
    color: '#666',
    marginBottom: 5,
  },

  resultValue: {
    fontSize: 18,
    fontWeight: '600',
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '60%',
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  optionText: {
    fontSize: 16,
  },

  closeButton: {
    backgroundColor: '#007AFF',
    marginTop: 20,
    borderRadius: 10,
    padding: 15,
  },

  closeText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});