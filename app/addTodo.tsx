import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors, glow, radius, shadow, spacing } from "./theme";

export default function AddTodo(props: { refresh: () => void }) {
  const [title, setTitle] = useState("");
  const db = useSQLiteContext(); // db object from <SQLiteProvider>

  const addTodo = async () => {
    if (!title.trim()) {
      Alert.alert("Please enter a todo title.");
      return;
    }
    try {
      await db.runAsync("INSERT INTO todos (title, completed) VALUES (?, ?);", [
        title.trim(),
        0,
      ]);
      setTitle("");
      props.refresh();
    } catch (err: any) {
      Alert.alert(err.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="What do you need to do?"
        placeholderTextColor={colors.textSecondary}
        value={title}
        onChangeText={setTitle}
        onSubmitEditing={addTodo}
        returnKeyType="done"
      />
      <TouchableOpacity
        style={styles.button}
        onPress={addTodo}
        activeOpacity={0.8}
      >
        <FontAwesome name="plus" size={18} color={colors.textOnPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    fontSize: 16,
    color: colors.textPrimary,
    ...shadow,
  },
  button: {
    marginLeft: spacing.sm,
    width: 46,
    height: 46,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    ...glow,
  },
});
