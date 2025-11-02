import React from "react";
import { View, Text, TouchableOpacity, Modal, StyleSheet } from "react-native";

interface DeleteNoteModalProps {
  visible: boolean;
  onCancel: () => void;
  onDelete: () => void;
}

const DeleteNoteModal: React.FC<DeleteNoteModalProps> = ({ visible, onCancel, onDelete }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Delete Note?</Text>
          <Text style={styles.message}>
            Are you sure you want to permanently delete this note? This action cannot be undone.
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteNoteModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalContainer: {
    backgroundColor: "#f8f7f5",
    width: "85%",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1c180d",
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 15,
    color: "#343A40",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#e5e5e5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#E57373",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    height: 48,
  },
  cancelText: {
    color: "#1c180d",
    fontWeight: "bold",
    fontSize: 16,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
