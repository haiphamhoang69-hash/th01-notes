
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <View style={styles.icon}>
        <Text style={styles.iconText}>📝</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {note.content}
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginBottom: 12,
    borderRadius: 14,
    elevation: 2,
  },
  icon: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#E9EEFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  iconText: {
    fontSize: 22,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#202A44",
    marginBottom: 5,
  },
  description: {
    fontSize: 13,
    color: "#777777",
    lineHeight: 19,
  },
  arrow: {
    fontSize: 28,
    color: "#999999",
    marginLeft: 8,
  },
});
