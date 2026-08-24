import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useSQLiteContext } from "expo-sqlite";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, shadow, spacing, typography } from "./theme";

type Todo = {
  id: number;
  title: string;
  completed: number;
  created_at?: string;
};

export default function Card(props: {
  todo: Todo;
  refresh: () => void;
  onEdit: (todo: Todo) => void;
}) {
  const todo = props.todo;
  const db = useSQLiteContext();

  const setCompleted = async () => {
    const markComplete = (todo.completed + 1) % 2; // toggle 0/1
    try {
      await db.runAsync("UPDATE todos SET completed = ? WHERE id = ?", [
        markComplete,
        todo.id,
      ]);
      props.refresh();
    } catch (err: any) {
      Alert.alert(err.message);
    }
  };

  const removeTodo = async () => {
    Alert.alert(
      "Delete todo?",
      `"${todo.title}" will be removed permanently.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await db.runAsync("DELETE FROM todos WHERE id = ?", [todo.id]);
              props.refresh();
            } catch (err: any) {
              Alert.alert(err.message);
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  const isDone = !!todo.completed;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={setCompleted}
        style={styles.checkbox}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <View
          style={[
            styles.checkCircle,
            isDone && {
              backgroundColor: colors.success,
              borderColor: colors.success,
            },
          ]}
        >
          {isDone && <FontAwesome name="check" size={12} color="#fff" />}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.textArea}
        activeOpacity={0.6}
        onPress={() => props.onEdit(todo)}
      >
        <Text
          style={[styles.text, isDone && styles.textDone]}
          numberOfLines={2}
        >
          {todo.title}
        </Text>
      </TouchableOpacity>

      <View
        style={[
          styles.badge,
          { backgroundColor: isDone ? colors.doneBg : colors.chipBg },
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            { color: isDone ? colors.textSecondary : colors.primary },
          ]}
        >
          {isDone ? "Done" : "To do"}
        </Text>
      </View>

      <TouchableOpacity onPress={removeTodo} style={styles.deleteButton}>
        <FontAwesome name="trash-o" size={20} color={colors.danger} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginVertical: spacing.xs,
    ...shadow,
  },
  checkbox: {
    marginRight: spacing.sm,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  textArea: {
    flex: 1,
    marginRight: spacing.sm,
  },
  text: {
    ...typography.body,
    color: colors.textPrimary,
  },
  textDone: {
    color: colors.textSecondary,
    textDecorationLine: "line-through",
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginRight: spacing.sm,
  },
  badgeText: {
    ...typography.caption,
  },
  deleteButton: {
    padding: spacing.xs,
  },
});
