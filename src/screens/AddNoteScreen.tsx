import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
// @ts-ignore: no type declarations for react-native-vector-icons/MaterialIcons
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import store from '../store/store';
import { addNote } from '../store/slice/notesSlice';
import { Note } from '../utils/types';

export default function AddNoteScreen({ navigation }: any) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedColor, setSelectedColor] = useState('#fff9c4');
  const dispatch = store.dispatch;

  const colors = ['#fff9c4', '#d1ffd7', '#e6e6fa', '#f5f5dc', '#ffdab9'];

  const handleSave = () => {
    console.log('Saving note:', { title, content, selectedColor });
    const note: Note = {
      id: Date.now().toString(),
      title,
      content,
      color: selectedColor,
      dateCreated: new Date(),
      dateModified: new Date(),
      isPinned: false,
    };
    dispatch(addNote(note));
    navigation.goBack(); // go back to home after saving
  };

  const handleDelete = () => {
    console.log('Note deleted');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f9f9" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={26} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Note</Text>
        <View style={styles.iconButton} />
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Title Input */}
        <TextInput
          style={[styles.titleInput, { backgroundColor: selectedColor }]}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />

        {/* Note Content Input */}
        <TextInput
          style={[
            styles.noteInput,
            { minHeight: 150, backgroundColor: selectedColor },
          ]}
          multiline
          placeholder="Start writing your note..."
          value={content}
          onChangeText={setContent}
        />

        {/* Color Picker */}
        <View style={{ marginTop: 16 }}>
          <Text style={styles.sectionTitle}>Color</Text>
          <View style={styles.colorPicker}>
            {colors.map(color => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.colorCircle,
                  { backgroundColor: color },
                  selectedColor === color && styles.colorSelected,
                ]}
                onPress={() => setSelectedColor(color)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Icon name="save" size={22} color="#231d0f" />
          <Text style={styles.saveText}>Save Note</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Root layout
  container: {
    flex: 1,
    backgroundColor: '#f8f7f5',
  },

  // Header styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
    backgroundColor: '#f8f7f5',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },

  // Inputs
  contentContainer: {
    padding: 16,
  },
  titleInput: {
    borderRadius: 8,
    backgroundColor: '#f8f7f5',
    padding: 12,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  noteInput: {
    borderRadius: 8,
    backgroundColor: '#f8f7f5',
    padding: 12,
    fontSize: 16,
    color: '#1A1A1A',
    textAlignVertical: 'top',
  },

  // Color Picker
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1A1A1A',
  },
  colorPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  colorSelected: {
    borderWidth: 3,
    borderColor: '#f9b006',
  },

  // Footer
  footer: {
    padding: 16,
    backgroundColor: '#f8f7f5',
    borderTopWidth: 0.5,
    borderTopColor: '#ddd',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9b006',
    borderRadius: 10,
    height: 56,
  },
  saveText: {
    color: '#231d0f',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
});
