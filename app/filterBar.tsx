import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing, typography } from "./theme";

export type FilterKey = "all" | "active" | "done";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "To Do" },
  { key: "done", label: "Done" },
];

export default function FilterBar(props: {
  value: FilterKey;
  onChange: (key: FilterKey) => void;
  remaining: number;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.chips}>
        {FILTERS.map((f) => {
          const active = props.value === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              onPress={() => props.onChange(f.key)}
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={styles.remaining}>{props.remaining} left</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  chips: {
    flexDirection: "row",
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.chipBg,
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: colors.chipActiveBg,
  },
  chipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.textOnPrimary,
  },
  remaining: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
