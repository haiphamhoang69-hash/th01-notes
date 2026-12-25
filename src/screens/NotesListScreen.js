
import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import NoteCard from "../components/NoteCard";

export default function NotesListScreen({ notes, onAdd, onSelect }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.subtitle}>MY PERSONAL NOTES</Text>
          <Text style={styles.heading}>GHI CHÚ CỦA TÔI</Text>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={onAdd}>
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.count}>
        Bạn có {notes.length} ghi chú
      </Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => onSelect(item)}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>Chưa có ghi chú nào</Text>
            <Text style={styles.emptyText}>
              Nhấn nút + để tạo ghi chú đầu tiên.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 55,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  subtitle: {
    fontSize: 11,
    color: "#777777",
    letterSpacing: 2,
    marginBottom: 7,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#202A44",
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#536DFE",
    alignItems: "center",
    justifyContent: "center",
  },
  addText: {
    color: "#FFFFFF",
    fontSize: 30,
    lineHeight: 34,
  },
  count: {
    fontSize: 14,
    color: "#777777",
    marginBottom: 15,
  },
  list: {
    paddingBottom: 30,
    flexGrow: 1,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
  },
  emptyIcon: {
    fontSize: 45,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#202A44",
  },
  emptyText: {
    color: "#888888",
    marginTop: 8,
    textAlign: "center",
  },
});
