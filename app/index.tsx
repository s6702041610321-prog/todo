import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Stack, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AddTodo from "./addTodo";
import Card from "./card";
import EditTodo from "./editTodo";
import FilterBar, { FilterKey } from "./filterBar";
import { colors, radius, spacing, typography } from "./theme";

type Todo = {
  id: number;
  title: string;
  completed: number;
  created_at: string;
};

export default function Index() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const getTodos = async () => {
    try {
      const results = await db.getAllAsync<Todo>(
        "SELECT * FROM todos ORDER BY created_at DESC",
      );
      setTodos(results);
    } catch (err) {
      Alert.alert("Cannot read todos.");
    }
  };

  useEffect(() => {
    getTodos(); // load once when the screen mounts
  }, []);

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "done") return todos.filter((t) => !!t.completed);
    return todos;
  }, [todos, filter]);

  const remainingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos],
  );

  const clearCompleted = async () => {
    const doneCount = todos.length - remainingCount;
    if (doneCount === 0) return;
    Alert.alert(
      "Clear completed?",
      `This will remove ${doneCount} completed todo(s).`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            try {
              await db.runAsync("DELETE FROM todos WHERE completed = 1;");
              getTodos();
            } catch (err: any) {
              Alert.alert(err.message);
            }
          },
        },
      ],
    );
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <TouchableOpacity
              onPress={() => router.push("/stats")}
              style={styles.statsButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <FontAwesome name="bar-chart" size={20} color={colors.primary} />
            </TouchableOpacity>
          ),
        }}
      />
      <AddTodo refresh={getTodos} />
      <FilterBar
        value={filter}
        onChange={setFilter}
        remaining={remainingCount}
      />

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={filteredTodos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card todo={item} refresh={getTodos} onEdit={setEditingTodo} />
        )}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {filter === "done"
                ? "Nothing completed yet."
                : filter === "active"
                  ? "All caught up! 🎉"
                  : "No todos yet — add one above."}
            </Text>
          </View>
        )}
      />

      {todos.some((t) => t.completed) && (
        <TouchableOpacity style={styles.clearButton} onPress={clearCompleted}>
          <Text style={styles.clearButtonText}>Clear completed</Text>
        </TouchableOpacity>
      )}

      <EditTodo
        visible={!!editingTodo}
        todo={editingTodo}
        onClose={() => setEditingTodo(null)}
        refresh={getTodos}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statsButton: {
    marginRight: spacing.md,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: spacing.xl * 2,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
  },
  clearButton: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.chipBg,
    alignItems: "center",
  },
  clearButtonText: {
    ...typography.body,
    color: colors.danger,
    fontWeight: "600",
  },
});
