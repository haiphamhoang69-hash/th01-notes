
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Chi tiết ghi chú</Text>
      </View>

      <ScrollView style={styles.body}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>📝</Text>
        </View>

        <Text style={styles.label}>TIÊU ĐỀ</Text>
        <Text style={styles.title}>{note.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>NỘI DUNG</Text>
        <Text style={styles.content}>{note.content}</Text>
      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
          <Text style={styles.editText}>Chỉnh sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.deleteText}>Xóa ghi chú</Text>
        </TouchableOpacity>
      </View>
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
    alignItems: "center",
    marginBottom: 25,
  },
  back: {
    color: "#536DFE",
    fontSize: 16,
    fontWeight: "600",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "#202A44",
    marginRight: 65,
  },
  body: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
  },
  iconBox: {
    width: 55,
    height: 55,
    backgroundColor: "#E9EEFF",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },
  icon: {
    fontSize: 27,
  },
  label: {
    fontSize: 12,
    color: "#888888",
    letterSpacing: 1,
    fontWeight: "bold",
    marginBottom: 10,
  },
  title: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#202A44",
    lineHeight: 32,
  },
  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 25,
  },
  content: {
    fontSize: 16,
    color: "#444444",
    lineHeight: 27,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 20,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#536DFE",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  editText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#FFECEC",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  deleteText: {
    color: "#E53935",
    fontWeight: "bold",
  },
});
