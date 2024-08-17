import React from 'react';
import { Modal, View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../Utils/Colors';


const LanguageModal = ({ visible, onClose, onSelect }) => {
  const languageOptions = [
    { label: 'English', value: 'en' },
    { label: 'Russian', value: 'ru' },
    { label: 'Uzbek', value: 'uz' }
  ];

  const [selectedLanguage, setSelectedLanguage] = React.useState('en'); 

  const handleSelectLanguage = (value) => {
    setSelectedLanguage(value); 
    onSelect(value); 
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.headerContainer}>
            <Text style={styles.sortByText}>Select Language</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>
          {languageOptions.map(option => (
            <TouchableOpacity
              key={option.value}
              onPress={() => handleSelectLanguage(option.value)}
              style={[styles.option, selectedLanguage === option.value && styles.selectedOption]}
            >
              <Ionicons
                name={selectedLanguage === option.value ? 'radio-button-on' : 'radio-button-off'}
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

export default LanguageModal;
