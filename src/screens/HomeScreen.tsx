import React, { use } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';
// @ts-ignore: no type declarations for react-native-vector-icons/MaterialIcons
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Note } from '../utils/types';
import DeleteNoteModal from '../components/DeleteDialog';
import store, { RootState } from '../store/store';
import { useSelector } from 'react-redux';
import { deleteNote, updateNote } from '../store/slice/notesSlice';

export default function HomeScreen({ navigation }: any) {
  const [isVisible, setIsVisible] = React.useState(false);
  const [deleteNoteId, setDeleteNoteId] = React.useState<string>('');
  const [searchText, setSearchText] = React.useState<string>('');
  const dispatch = store.dispatch;
  const { notes, loading, error } = useSelector(
    (state: RootState) => state.notes,
  );
  const handleDelete = () => {
    console.log('Note deleted with id:', deleteNoteId);
    dispatch(deleteNote(deleteNoteId));
    setIsVisible(false);
  };

  const handlePin = (noteId: string) => {
    console.log('Pinned note with id:', noteId);
    const pinnedNote = notes.find((note: Note) => note.id === noteId);
    if (pinnedNote) {
      const updatedNote = { ...pinnedNote, isPinned: !pinnedNote.isPinned };
      dispatch(updateNote(updatedNote));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f9f9" />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <DeleteNoteModal
          visible={isVisible}
          onCancel={() => setIsVisible(false)}
          onDelete={() => handleDelete()}
        />
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <View style={styles.topBarHeader}>
            <Text style={styles.title}>My Notes</Text>
            <View style={styles.iconButton} />
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Icon
              name="search"
              size={22}
              color="#6B7280"
              style={styles.searchIcon}
            />
            <TextInput
              onChangeText={setSearchText}
              placeholder="Search your notes..."
              placeholderTextColor="#6B7280"
              style={styles.searchInput}
            />
          </View>
        </View>

        {error && (
          <Text style={{ color: 'red', paddingHorizontal: 16, marginTop: 8 }}>
            Error loading notes: {error}
          </Text>
        )}

        {/* Pinned Section */}
        <Text style={styles.sectionTitle}>Pinned</Text>

        <FlatList
          data={notes.filter(
            note =>
              note.isPinned &&
              note.title.toLowerCase().includes(searchText.toLowerCase()),
          )}
          keyExtractor={item => item.id}
          renderItem={({ item: note }) => (
            <NoteCard
              note={note}
              onEdit={() =>
                navigation.navigate('EditNote', { noteId: note.id })
              }
              onPin={() => handlePin(note.id)}
              onDelete={() => {
                setDeleteNoteId(note.id);
                setIsVisible(true);
              }}
            />
          )}
          ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
          showsHorizontalScrollIndicator={false}
          ListEmptyComponent={() => (
            <Text style={{ paddingHorizontal: 16, color: '#6B7280' }}>
              {loading ? 'Loading pinned notes...' : 'No pinned notes'}
            </Text>
          )}
        />

        {/* Notes Section */}
        <Text style={styles.sectionTitle}>Notes</Text>

        <FlatList
          data={notes.filter(note =>
            note.title.toLowerCase().includes(searchText.toLowerCase()),
          )}
          keyExtractor={item => item.id}
          renderItem={({ item: note }) => (
            <NoteCard
              note={note}
              onEdit={() =>
                navigation.navigate('EditNote', { noteId: note.id })
              }
              onPin={() => handlePin(note.id)}
              onDelete={() => {
                setDeleteNoteId(note.id);
                setIsVisible(true);
              }}
            />
          )}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          contentContainerStyle={{ paddingBottom: 8 }}
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <Text style={{ paddingHorizontal: 16, color: '#6B7280' }}>
              {loading ? 'Loading notes...' : 'No notes found.'}
            </Text>
          )}
        />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddNote')}
      >
        <Icon name="add" size={36} color="#1A1A1A" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function NoteCard({
  note,
  onEdit,
  onDelete,
  onPin,
}: {
  note: Note;
  onEdit?: () => void;
  onDelete?: () => void;
  onPin?: () => void;
}) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  return (
    <View style={[styles.noteCard, { backgroundColor: note.color }]}>
      <Text style={styles.noteTitle}>{note.title}</Text>
      <Text style={styles.noteText}>
        {note.content.length > 100 && !isExpanded
          ? note.content.substring(0, 100) + '...'
          : note.content}
      </Text>
      <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
        <Text style={{ color: '#3B82F6' }}>
          {isExpanded ? 'Show Less' : 'Read More'}
        </Text>
      </TouchableOpacity>
      <Text style={styles.noteDate}>{new Date(note.dateCreated).toDateString()}</Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          marginTop: 8,
        }}
      >
        <TouchableOpacity style={styles.iconButton} onPress={onEdit}>
          <Icon name="edit" size={22} color="#231d0f" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={onDelete}>
          <Icon name="delete" size={22} color="#231d0f" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={onPin}>
          <Icon
            name="push-pin"
            size={22}
            color={note.isPinned ? '#3B82F6' : '#231d0f'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  topBar: {
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  topBarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  iconButton: {
    padding: 8,
    backgroundColor: '#00000010',
    borderRadius: 22,
    marginLeft: 8,
  },
  searchContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  searchInput: {
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    paddingVertical: 10,
    paddingLeft: 40,
    paddingRight: 12,
    color: '#1A1A1A',
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 8,
    paddingHorizontal: 16,
    color: '#1A1A1A',
  },
  noteCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
  },
  noteCardYellow: {
    backgroundColor: '#FFFACD',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
  },
  noteCardGreen: {
    backgroundColor: '#DFF2E2',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
  },
  noteCardLavender: {
    backgroundColor: '#E6E6FA',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
  },
  noteCardBeige: {
    backgroundColor: '#F5F5DC',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
  },
  pin: {
    textAlign: 'right',
    fontSize: 18,
  },
  noteTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  noteText: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 6,
  },
  noteDate: {
    fontSize: 13,
    color: '#6B7280',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#ffb300',
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
