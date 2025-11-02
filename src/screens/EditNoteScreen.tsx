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
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import store from '../store/store';
import { Note } from '../utils/types';
import { deleteNote, updateNote } from '../store/slice/notesSlice';

const colorOptions = ['#fff9c4', '#d1ffd7', '#e6e6fa', '#f5f5dc', '#ffdab9'];

const EditNoteScreen = ({ navigation, route }: any) => {
  const notes = useSelector((state: any) => state.notes.notes);
  const { noteId } = route.params;
  const selectedNote = notes.find((note: any) => note.id === noteId);
  const [title, setTitle] = useState(selectedNote ? selectedNote.title : '');
  const dispatch = store.dispatch;
  const [content, setContent] = useState(
    selectedNote ? selectedNote.content : '',
  );
  const [selectedColor, setSelectedColor] = useState(
    selectedNote ? selectedNote.color : '#fff9c4',
  );

  const handleUpdate = () => {
    console.log('Updated note:', { title, content, selectedColor });
    const note: Note = {
      id: noteId,
      title,
      content,
      color: selectedColor,
      dateCreated: selectedNote.dateCreated,
      dateModified: new Date(),
      isPinned: selectedNote.isPinned,
    }
    dispatch(updateNote(note));
    navigation.goBack();
  };

  const handleDelete = () => {
    console.log('Note deleted!');
    dispatch(deleteNote(noteId));
    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fcfbf8' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f9f9" />
      <View style={[styles.container, { backgroundColor: '#fcfbf8' }]}>
        {/* Top App Bar */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.iconButton}
          >
            <Icon name="arrow-back" size={24} color="#1c180d" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Edit Note</Text>

          <TouchableOpacity style={styles.iconButton}>
            <Icon name="more-vert" size={24} color="#1c180d" />
          </TouchableOpacity>
        </View>

        {/* Body */}
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Title */}
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            style={[styles.titleInput, { backgroundColor: selectedColor }]}
          />

          {/* Content */}
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Write your note..."
            multiline
            textAlignVertical="top"
            style={[styles.contentInput, { backgroundColor: selectedColor }]}
          />

          {/* Color Picker */}
          <View style={{ marginTop: 24 }}>
            <Text style={styles.sectionLabel}>Color</Text>
            <View style={styles.colorRow}>
              {colorOptions.map(color => (
                <TouchableOpacity
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.colorCircle,
                    {
                      backgroundColor: color,
                      borderColor:
                        selectedColor === color ? '#f9b006' : '#e9e1ce',
                      borderWidth: selectedColor === color ? 3 : 1,
                    },
                  ]}
                />
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Footer Buttons */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
            <Text style={styles.updateText}>Update</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EditNoteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1c180d',
  },
  titleInput: {
    backgroundColor: '#f4f0e6',
    borderRadius: 12,
    padding: 12,
    fontSize: 20,
    fontWeight: '600',
    color: '#1c180d',
  },
  contentInput: {
    backgroundColor: '#f4f0e6',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1c180d',
    marginTop: 16,
    minHeight: 200,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1c180d',
    marginBottom: 8,
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fcfbf8',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#f4f0e6',
    borderRadius: 8,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  updateButton: {
    flex: 1,
    backgroundColor: '#f9b006',
    borderRadius: 8,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  deleteText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1c180d',
  },
  updateText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1c180d',
  },
});
