
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

export default function NoteFormScreen({ note, onBack, onSave }) {
  const [title, setTitle] = useState(note ? note.title : "");
  const [content, setContent] = useState(note ? note.content : "");

  useEffect(() => {
    setTitle(note ? note.title : "");
    setContent(note ? note.content : "");
  }, [note]);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập tiêu đề ghi chú.");
      return;
    }

    if (!content.trim()) {
      Alert.alert("Thông báo", "Vui lòng nhập nội dung ghi chú.");
      return;
    }

    onSave(title, content);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {note ? "Sửa ghi chú" : "Thêm ghi chú"}
        </Text>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>TIÊU ĐỀ</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú..."
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        <Text style={styles.label}>NỘI DUNG</Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Nhập nội dung ghi chú..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          maxLength={2000}
        />

        <Text style={styles.hint}>
          Tiêu đề tối đa 100 ký tự, nội dung tối đa 2000 ký tự.
        </Text>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>
            {note ? "Lưu thay đổi" : "Tạo ghi chú"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={onBack}>
          <Text style={styles.cancelText}>Hủy</Text>
        </TouchableOpacity>
      </ScrollView>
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
    marginBottom: 30,
  },
  back: {
    color: "#536DFE",
    fontSize: 16,
    fontWeight: "600",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 19,
    fontWeight: "bold",
    color: "#202A44",
    marginRight: 65,
  },
  label: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#555555",
    marginBottom: 10,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    marginBottom: 20,
  },
  textArea: {
    height: 200,
  },
  hint: {
    fontSize: 12,
    color: "#888888",
    marginBottom: 25,
  },
  saveButton: {
    backgroundColor: "#536DFE",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  cancelButton: {
    padding: 15,
    alignItems: "center",
    marginTop: 5,
  },
  cancelText: {
    color: "#777777",
    fontSize: 15,
  },
});
