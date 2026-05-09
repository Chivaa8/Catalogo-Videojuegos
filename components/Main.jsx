import { useMemo, useState } from "react";
import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GAMES } from "../lib/games";
import { GameCard } from "./GameCard";
import { GameDetail } from "./GameDetail";
import { Logo } from "./Logo";

const FILTERS = [
  { id: "score-desc", label: "Puntuacio alta", description: "De millor a pitjor nota" },
  { id: "score-asc", label: "Puntuacio baixa", description: "De pitjor a millor nota" },
  { id: "genre", label: "Genere", description: "Agrupat per tipus de joc" },
  { id: "alphabetic", label: "A-Z", description: "Ordre alfabetic" },
];

function sortGames(filterId) {
  const games = [...GAMES];

  if (filterId === "score-asc") {
    return games.sort((a, b) => a.score - b.score);
  }

  if (filterId === "genre") {
    return games.sort((a, b) => a.genre.localeCompare(b.genre) || a.title.localeCompare(b.title));
  }

  if (filterId === "alphabetic") {
    return games.sort((a, b) => a.title.localeCompare(b.title));
  }

  return games.sort((a, b) => b.score - a.score);
}

export function Main() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("score-desc");
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const filteredGames = useMemo(() => sortGames(selectedFilter), [selectedFilter]);
  const currentFilter = FILTERS.find((filter) => filter.id === selectedFilter);

  function handleSelectGame(game) {
    Alert.alert("Videojoc seleccionat", game.title);
    setSelectedGame(game);
  }

  function handleSelectFilter(filterId) {
    setSelectedFilter(filterId);
    setIsFilterVisible(false);
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 8 }]}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Logo />
          <Pressable style={({ pressed }) => [styles.filterButton, pressed && styles.pressed]} onPress={() => setIsFilterVisible(true)}>
            <Text style={styles.filterIcon}>≡</Text>
          </Pressable>
        </View>
        <View style={styles.subtitleRow}>
          <Text style={styles.subtitle}>Cataleg interactiu inspirat en Metacritic</Text>
          <Text style={styles.activeFilter}>{currentFilter?.label}</Text>
        </View>
      </View>

      <FlatList
        data={filteredGames}
        extraData={selectedFilter}
        keyExtractor={(game) => game.slug}
        renderItem={({ item, index }) => (
          <GameCard game={item} index={index} onPress={() => handleSelectGame(item)} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={isFilterVisible} animationType="fade" transparent>
        <Pressable style={styles.filterOverlay} onPress={() => setIsFilterVisible(false)}>
          <View style={styles.filterPanel}>
            <Text style={styles.filterTitle}>Filtrar cataleg</Text>
            {FILTERS.map((filter) => {
              const isActive = filter.id === selectedFilter;

              return (
                <Pressable
                  key={filter.id}
                  style={({ pressed }) => [styles.filterOption, isActive && styles.filterOptionActive, pressed && styles.pressed]}
                  onPress={() => handleSelectFilter(filter.id)}
                >
                  <View style={styles.filterOptionText}>
                    <Text style={[styles.filterOptionLabel, isActive && styles.filterOptionLabelActive]}>{filter.label}</Text>
                    <Text style={styles.filterOptionDescription}>{filter.description}</Text>
                  </View>
                  <View style={[styles.radio, isActive && styles.radioActive]} />
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>

      <Modal visible={Boolean(selectedGame)} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedGame && <GameDetail game={selectedGame} />}
            <Pressable style={styles.closeButton} onPress={() => setSelectedGame(null)}>
              <Text style={styles.closeButtonText}>Tancar fitxa</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    marginBottom: 18,
  },
  headerTop: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  filterButton: {
    alignItems: "center",
    backgroundColor: "#22c55e",
    borderRadius: 14,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  filterIcon: {
    color: "#052e16",
    fontSize: 26,
    fontWeight: "900",
    lineHeight: 28,
  },
  pressed: {
    opacity: 0.75,
  },
  subtitleRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
    marginTop: 8,
  },
  subtitle: {
    color: "#a7b0c3",
    flex: 1,
    fontSize: 15,
  },
  activeFilter: {
    color: "#22c55e",
    fontSize: 13,
    fontWeight: "800",
  },
  list: {
    paddingBottom: 28,
    gap: 16,
  },
  filterOverlay: {
    alignItems: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 96,
  },
  filterPanel: {
    backgroundColor: "#111827",
    borderColor: "#1f2a44",
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    padding: 14,
    width: "88%",
  },
  filterTitle: {
    color: "#f8fafc",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 4,
  },
  filterOption: {
    alignItems: "center",
    backgroundColor: "#0b1220",
    borderColor: "#1f2a44",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
    padding: 12,
  },
  filterOptionActive: {
    borderColor: "#22c55e",
  },
  filterOptionText: {
    flex: 1,
  },
  filterOptionLabel: {
    color: "#f8fafc",
    fontSize: 15,
    fontWeight: "800",
  },
  filterOptionLabelActive: {
    color: "#22c55e",
  },
  filterOptionDescription: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 3,
  },
  radio: {
    borderColor: "#64748b",
    borderRadius: 8,
    borderWidth: 2,
    height: 16,
    width: 16,
  },
  radioActive: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  modalContent: {
    backgroundColor: "#111827",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 18,
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#22c55e",
    borderRadius: 14,
    paddingVertical: 14,
  },
  closeButtonText: {
    color: "#052e16",
    fontSize: 16,
    fontWeight: "800",
  },
});