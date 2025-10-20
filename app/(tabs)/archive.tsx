// app/(tabs)/archive.tsx
import { Text, View } from "@/components/Themed";
import { getArchive } from "@/lib/archiveStore";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet } from "react-native";

type Row = { id: string; date: string; time: string; value: number };

export default function ArchiveScreen() {
  const [rows, setRows] = useState<Row[]>([]);

  useFocusEffect(
    useCallback(() => {
      setRows(getArchive());
    }, [])
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={rows}
        keyExtractor={(i) => i.id + i.time}
        ListHeaderComponent={() => (
          <View style={[styles.row, styles.head]}>
            <Text style={[styles.cell, styles.cellDate]}>Date</Text>
            <Text style={[styles.cell, styles.cellTime]}>Time</Text>
            <Text style={[styles.cell, styles.cellRead]}>Reading</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={[styles.cell, styles.cellDate]}>{item.date}</Text>
            <Text style={[styles.cell, styles.cellTime]}>{item.time}</Text>
            <Text style={[styles.cell, styles.cellRead]}>{item.value}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  head: { backgroundColor: "rgba(0,0,0,0.04)" },
  row: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(0,0,0,0.08)",
  },
  cell: { fontSize: 15 },
  cellDate: { width: 120 },
  cellTime: { width: 90 },
  cellRead: { flex: 1 },
});
