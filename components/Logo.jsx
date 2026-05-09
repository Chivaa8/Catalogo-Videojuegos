import { StyleSheet, Text, View } from "react-native";

export function Logo() {
  return (
    <View style={styles.container}>
      <Text style={styles.mark}>VG</Text>
      <View>
        <Text style={styles.title}>Videojuegos DIW</Text>
        <Text style={styles.caption}>Reviews, scores i fitxes</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
  },
  mark: {
    backgroundColor: "#22c55e",
    borderRadius: 12,
    color: "#052e16",
    fontSize: 24,
    fontWeight: "900",
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  title: {
    color: "#f8fafc",
    fontSize: 28,
    fontWeight: "900",
  },
  caption: {
    color: "#94a3b8",
    fontSize: 13,
    fontWeight: "700",
  },
});