import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../../utils/types';

interface NotesState {
  notes: Note[];
  loading: boolean;
  error: string | null;
}

const initialState: NotesState = {
  notes: [],
  loading: false,
  error: null,
};

const STORAGE_KEY = '@notes_data';

// 🔹 Load all notes from AsyncStorage
export const loadNotes = createAsyncThunk('notes/load', async () => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as Note[]) : [];
});

// 🔹 Save new note
export const addNote = createAsyncThunk('notes/add', async (note: Note, { getState }: any) => {
  const { notes } = getState().notes;
  const updated = [...notes, note];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return note;
});

// 🔹 Update existing note
export const updateNote = createAsyncThunk(
  'notes/update',
  async (updatedNote: Note, { getState }: any) => {
    const { notes } = getState().notes;
    const updated = notes.map((n: Note) => (n.id === updatedNote.id ? updatedNote : n));
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updatedNote;
  }
);

// 🔹 Delete note
export const deleteNote = createAsyncThunk('notes/delete', async (noteId: string, { getState }: any) => {
  const { notes } = getState().notes;
  const updated = notes.filter((n: Note) => n.id !== noteId);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return noteId;
});

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadNotes.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = action.payload;
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.notes.push(action.payload);
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        const index = state.notes.findIndex((n) => n.id === action.payload.id);
        if (index !== -1) state.notes[index] = action.payload;
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.notes = state.notes.filter((n) => n.id !== action.payload);
      })
      .addCase(loadNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load notes';
      });
  },
});

export default notesSlice.reducer;
