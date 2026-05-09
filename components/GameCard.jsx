import { useEffect, useRef } from "react";
import { Animated, Image, Pressable, StyleSheet, Text, View } from "react-native";

export function GameCard({ game, index, onPress }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        delay: index * 90,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        delay: index * 90,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, opacity, translateY]);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
        <Image source={typeof game.image === "string" ? { uri: game.image } : game.image} style={styles.image} resizeMode="contain" />

        <View style={styles.content}>
          <View style={styles.topRow}>
            <Text style={styles.title}>{game.title}</Text>
            <View style={styles.scoreBox}>
              <Text style={styles.score}>{game.score}</Text>
            </View>
          </View>

          <Text style={styles.description} numberOfLines={3}>{game.description}</Text>

          <View style={styles.metaRow}>
            <Text style={styles.meta}>{game.platform}</Text>
            <Text style={styles.meta}>{game.releaseDate}</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: "#101827",
    borderColor: "#1f2a44",
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    gap: 14,
    padding: 12,
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  image: {
    backgroundColor: "#0b1220",
    borderRadius: 12,
    height: 128,
    width: 92,
  },
  content: {
    flex: 1,
    minHeight: 128,
    justifyContent: "space-between",
  },
  topRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },
  title: {
    color: "#f8fafc",
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
  },
  scoreBox: {
    alignItems: "center",
    backgroundColor: "#22c55e",
    borderRadius: 8,
    height: 36,
    justifyContent: "center",
    width: 44,
  },
  score: {
    color: "#052e16",
    fontSize: 18,
    fontWeight: "900",
  },
  description: {
    color: "#cbd5e1",
    fontSize: 14,
    lineHeight: 20,
    marginVertical: 8,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  meta: {
    color: "#93c5fd",
    fontSize: 13,
    fontWeight: "700",
  },
});