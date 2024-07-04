import React from 'react';
import { Modal, View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';

const SortModal = ({ visible, onClose, onSelect }) => {
  const sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Rating', value: 'rating' }
  ];

  // State to manage selected option
  const [selectedOption, setSelectedOption] = React.useState('name'); 

  const handleSelectOption = (value) => {
    setSelectedOption(value); 
    onSelect(value); 
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.headerContainer}>
            <Text style={styles.sortByText}>Sort by</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>
          {sortOptions.map(option => (
            <TouchableOpacity
              key={option.value}
              onPress={() => handleSelectOption(option.value)}
              style={[styles.option, selectedOption === option.value && styles.selectedOption]}
            >
              <Ionicons
                name={selectedOption === option.value ? 'radio-button-on' : 'radio-button-off'}
                size={24}
                color={Colors.PRIMARY}
                style={styles.radioIcon}
              />
              <Text style={styles.optionText}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  modalContent: {
    backgroundColor: Colors.WHITE,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sortByText: {
    fontSize: 18,
    fontFamily: 'Verdana',
    color: Colors.BLACK,
    fontWeight: 'bold'
  },
  doneText: {
    fontSize: 18,
    color: Colors.PRIMARY,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  selectedOption: {
    borderRadius: 5,
  },
  radioIcon: {
    marginRight: 10,
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'Verdana',
    color: Colors.BLACK,
  },
});

export default SortModal;
