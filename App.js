
import React, { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";

import NotesListScreen from "./src/screens/NotesListScreen";
import NoteDetailScreen from "./src/screens/NoteDetailScreen";
import NoteFormScreen from "./src/screens/NoteFormScreen";

const INITIAL_NOTES = [
  {
    id: "1",
    title: "30 ngày nữa về",
    content: "Gần tết rồi.",
  },
  {
    id: "2",
    title: "4h chiều đi làm",
    content: "Lương 20tr.",
  },
];

export default function App() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [screen, setScreen] = useState("list");
  const [selectedNote, setSelectedNote] = useState(null);

  // Mở chi tiết ghi chú
  const openDetail = (note) => {
    setSelectedNote(note);
    setScreen("detail");
  };

  // Mở form thêm ghi chú
  const openAdd = () => {
    setSelectedNote(null);
    setScreen("form");
  };

  // Mở form sửa ghi chú
  const openEdit = () => {
    setScreen("form");
  };

  // Lưu ghi chú
  const saveNote = (title, content) => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        "Thông báo",
        "Vui lòng nhập đầy đủ tiêu đề và nội dung."
      );
      return;
    }

    if (selectedNote) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === selectedNote.id
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
      };

      setNotes((currentNotes) => [
        newNote,
        ...currentNotes,
      ]);
    }

    setSelectedNote(null);
    setScreen("list");
  };

  // Thực hiện xóa ghi chú
  const confirmDelete = () => {
    if (!selectedNote) return;

    const noteId = selectedNote.id;

    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== noteId)
    );

    setSelectedNote(null);
    setScreen("list");
  };

  // Xác nhận xóa trên web và điện thoại
  const deleteNote = () => {
    if (!selectedNote) return;

    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Bạn có chắc chắn muốn xóa ghi chú này không?"
      );

      if (confirmed) {
        confirmDelete();
      }
    } else {
      Alert.alert(
        "Xác nhận xóa",
        "Bạn có chắc chắn muốn xóa ghi chú này không?",
        [
          {
            text: "Hủy",
            style: "cancel",
          },
          {
            text: "Xóa",
            style: "destructive",
            onPress: confirmDelete,
          },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {screen === "list" && (
        <NotesListScreen
          notes={notes}
          onAdd={openAdd}
          onSelect={openDetail}
        />
      )}

      {screen === "detail" && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setScreen("list")}
          onEdit={openEdit}
          onDelete={deleteNote}
        />
      )}

      {screen === "form" && (
        <NoteFormScreen
          note={selectedNote}
          onBack={() =>
            setScreen(selectedNote ? "detail" : "list")
          }
          onSave={saveNote}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },
});
