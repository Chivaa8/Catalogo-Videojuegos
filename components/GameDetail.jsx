import { Image, StyleSheet, Text, View } from "react-native";

const DEFAULT_LABELS = {
  detailTitle: "Ficha del videojuego",
  platform: "Plataforma",
  genre: "Genero",
  release: "Lanzamiento",
  duration: "Duracion",
};

export function GameDetail({ game, labels = DEFAULT_LABELS }) {
  return (
    <View style={styles.container}>
      <Image source={typeof game.image === "string" ? { uri: game.image } : game.image} style={styles.hero} resizeMode="contain" />

      <View style={styles.titleRow}>
        <View style={styles.titleColumn}>
          <Text style={styles.label}>{labels.detailTitle}</Text>
          <Text style={styles.title}>{game.title}</Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.score}>{game.score}</Text>
        </View>
      </View>

      <Text style={styles.description}>{game.description}</Text>

      <View style={styles.infoGrid}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>{labels.platform}</Text>
          <Text style={styles.infoValue}>{game.platform}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>{labels.genre}</Text>
          <Text style={styles.infoValue}>{game.genre}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>{labels.release}</Text>
          <Text style={styles.infoValue}>{game.releaseDate}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>{labels.duration}</Text>
          <Text style={styles.infoValue}>{game.hours}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  hero: {
    alignSelf: "center",
    backgroundColor: "#0b1220",
    borderRadius: 18,
    height: 210,
    width: 150,
  },
  titleRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 14,
    justifyContent: "space-between",
  },
  titleColumn: {
    flex: 1,
  },
  label: {
    color: "#22c55e",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  title: {
    color: "#f8fafc",
    fontSize: 24,
    fontWeight: "900",
  },
  scoreBox: {
    alignItems: "center",
    backgroundColor: "#22c55e",
    borderRadius: 10,
    height: 48,
    justifyContent: "center",
    width: 56,
  },
  score: {
    color: "#052e16",
    fontSize: 22,
    fontWeight: "900",
  },
  description: {
    color: "#dbe4f0",
    fontSize: 15,
    lineHeight: 22,
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  infoItem: {
    backgroundColor: "#0b1220",
    borderColor: "#1f2a44",
    borderRadius: 12,
    borderWidth: 1,
    flexGrow: 1,
    minWidth: "46%",
    padding: 12,
  },
  infoLabel: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 4,
  },
  infoValue: {
    color: "#f8fafc",
    fontSize: 14,
    fontWeight: "800",
  },
});