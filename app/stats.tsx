import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFocusEffect } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, shadow, spacing, typography } from "./theme";

type Counts = { done: number; active: number; total: number };

export default function Stats() {
  const db = useSQLiteContext();
  const [counts, setCounts] = useState<Counts>({ done: 0, active: 0, total: 0 });

  const loadCounts = useCallback(async () => {
    const rows = await db.getAllAsync<{ completed: number; count: number }>(
      "SELECT completed, COUNT(*) as count FROM todos GROUP BY completed;"
    );
    let done = 0;
    let active = 0;
    rows.forEach((r) => {
      if (r.completed) done = r.count;
      else active = r.count;
    });
    setCounts({ done, active, total: done + active });
  }, [db]);

  // Re-run every time this screen gains focus, so numbers stay fresh
  // after adding/completing/deleting todos on the previous screen.
  useFocusEffect(
    useCallback(() => {
      loadCounts();
    }, [loadCounts])
  );

  const percent =
    counts.total === 0 ? 0 : Math.round((counts.done / counts.total) * 100);
  const doneRatio = counts.total === 0 ? 0 : counts.done / counts.total;
  const activeRatio = counts.total === 0 ? 0 : counts.active / counts.total;

  return (
    <View style={styles.screen}>
      <Text style={styles.percent}>{percent}%</Text>
      <Text style={styles.percentLabel}>งานที่เสร็จแล้ว</Text>

      <View style={styles.barTrack}>
        {counts.total === 0 ? (
          <View style={styles.barEmpty} />
        ) : (
          <>
            <View
              style={[
                styles.barSegment,
                { flex: doneRatio, backgroundColor: colors.success },
              ]}
            />
            <View
              style={[
                styles.barSegment,
                { flex: activeRatio, backgroundColor: colors.primary },
              ]}
            />
          </>
        )}
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: colors.success }]} />
          <Text style={styles.legendText}>เสร็จแล้ว</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: colors.primary }]} />
          <Text style={styles.legendText}>ยังไม่เสร็จ</Text>
        </View>
      </View>

      <View style={styles.cardsRow}>
        <View style={styles.statCard}>
          <FontAwesome name="check-circle" size={22} color={colors.success} />
          <Text style={styles.statNumber}>{counts.done}</Text>
          <Text style={styles.statLabel}>เสร็จแล้ว</Text>
        </View>
        <View style={styles.statCard}>
          <FontAwesome name="clock-o" size={22} color={colors.primary} />
          <Text style={styles.statNumber}>{counts.active}</Text>
          <Text style={styles.statLabel}>ยังไม่เสร็จ</Text>
        </View>
        <View style={styles.statCard}>
          <FontAwesome name="list-ul" size={22} color={colors.textSecondary} />
          <Text style={styles.statNumber}>{counts.total}</Text>
          <Text style={styles.statLabel}>ทั้งหมด</Text>
        </View>
      </View>

      {counts.total === 0 && (
        <Text style={styles.emptyHint}>ยังไม่มีข้อมูล ลองเพิ่ม todo ก่อนครับ</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    alignItems: "center",
  },
  percent: {
    fontSize: 56,
    fontWeight: "800",
    color: colors.primary,
    marginTop: spacing.xl,
  },
  percentLabel: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  barTrack: {
    flexDirection: "row",
    width: "100%",
    height: 18,
    borderRadius: radius.pill,
    overflow: "hidden",
    backgroundColor: colors.chipBg,
  },
  barSegment: {
    height: "100%",
  },
  barEmpty: {
    flex: 1,
  },
  legendRow: {
    flexDirection: "row",
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
    marginRight: spacing.xs,
  },
  legendText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  cardsRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
    marginHorizontal: spacing.xs,
    ...shadow,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  emptyHint: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xl,
    textAlign: "center",
  },
});
