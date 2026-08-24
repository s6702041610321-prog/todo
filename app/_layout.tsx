import { Stack } from "expo-router";
import { SQLiteDatabase, SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { colors } from "./theme";

export default function RootLayout() {
  // Creates the table if it doesn't exist yet, and adds the created_at
  // column with a migration-safe check (won't crash on existing installs).
  const createTable = async (db: SQLiteDatabase) => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);

    // Simple migration: add created_at to older DBs that don't have it yet.
    const columns = await db.getAllAsync<{ name: string }>(
      `PRAGMA table_info(todos);`
    );
    const hasCreatedAt = columns.some((c) => c.name === "created_at");
    if (!hasCreatedAt) {
      await db.execAsync(
        `ALTER TABLE todos ADD COLUMN created_at TEXT NOT NULL DEFAULT (datetime('now'));`
      );
    }
  };

  return (
    <SQLiteProvider
      databaseName="todos.db"
      onInit={createTable}
      options={{ useNewConnection: false }}
    >
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { fontWeight: "700" },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: "My Todos" }}
        />
        <Stack.Screen
          name="stats"
          options={{ title: "สรุปสถิติ" }}
        />
      </Stack>
    </SQLiteProvider>
  );
}
