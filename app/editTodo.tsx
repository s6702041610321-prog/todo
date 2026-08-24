import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors, radius, spacing, typography } from "./theme";

type Todo = { id: number; title: string; completed: number };

export default function EditTodo(props: {
  visible: boolean;
  todo: Todo | null;
  onClose: () => void;
  refresh: () => void;
}) {
  const db = useSQLiteContext();
  const [title, setTitle] = useState("");

  // Sync local input whenever a new todo is opened for editing.
  useEffect(() => {
    if (props.todo) setTitle(props.todo.title);
  }, [props.todo]);

  const saveEdit = async () => {
    if (!props.todo) return;
    if (!title.trim()) {
      Alert.alert("Title can't be empty.");
      return;
    }
    try {
      await db.runAsync("UPDATE todos SET title = ? WHERE id = ?;", [
        title.trim(),
        props.todo.id,
      ]);
      props.refresh();
      props.onClose();
    } catch (err: any) {
      Alert.alert(err.message);
    }
  };

  return (
    <Modal
      visible={props.visible}
      transparent
      animationType="fade"
      onRequestClose={props.onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.heading}>Edit Todo</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            autoFocus
          />
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={props.onClose}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={saveEdit}
            >
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  card: {
    width: "100%",
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  heading: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  button: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
    marginLeft: spacing.sm,
  },
  cancelButton: {
    backgroundColor: colors.chipBg,
  },
  cancelText: {
    color: colors.textSecondary,
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: colors.primary,
  },
  saveText: {
    color: colors.textOnPrimary,
    fontWeight: "600",
  },
});
