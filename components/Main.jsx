import { useMemo, useState } from "react";
import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GAMES } from "../lib/games";
import { GameCard } from "./GameCard";
import { GameDetail } from "./GameDetail";
import { Logo } from "./Logo";

const LANGUAGES = [
  { id: "es", label: "ES" },
  { id: "ca", label: "CA" },
  { id: "en", label: "EN" },
];

const TEXTS = {
  es: {
    subtitle: "Catalogo interactivo inspirado en Metacritic",
    searchPlaceholder: "Buscar por nombre, genero, plataforma o anio",
    alertTitle: "Videojuego seleccionado",
    filterTitle: "Filtrar catalogo",
    emptyTitle: "No hay resultados",
    emptyText: "Prueba con otro titulo, genero o plataforma.",
    closeDetail: "Cerrar ficha",
    detailTitle: "Ficha del videojuego",
    platform: "Plataforma",
    genre: "Genero",
    release: "Lanzamiento",
    duration: "Duracion",
    filters: {
      "score-desc": { label: "Puntuacion alta", description: "De mejor a peor nota" },
      "score-asc": { label: "Puntuacion baja", description: "De peor a mejor nota" },
      genre: { label: "Genero", description: "Agrupado por tipo de juego" },
      alphabetic: { label: "A-Z", description: "Orden alfabetico" },
    },
  },
  ca: {
    subtitle: "Cataleg interactiu inspirat en Metacritic",
    searchPlaceholder: "Cerca per nom, genere, plataforma o any",
    alertTitle: "Videojoc seleccionat",
    filterTitle: "Filtrar cataleg",
    emptyTitle: "No hi ha resultats",
    emptyText: "Prova amb un altre titol, genere o plataforma.",
    closeDetail: "Tancar fitxa",
    detailTitle: "Fitxa del videojoc",
    platform: "Plataforma",
    genre: "Genere",
    release: "Llancament",
    duration: "Durada",
    filters: {
      "score-desc": { label: "Puntuacio alta", description: "De millor a pitjor nota" },
      "score-asc": { label: "Puntuacio baixa", description: "De pitjor a millor nota" },
      genre: { label: "Genere", description: "Agrupat per tipus de joc" },
      alphabetic: { label: "A-Z", description: "Ordre alfabetic" },
    },
  },
  en: {
    subtitle: "Interactive catalog inspired by Metacritic",
    searchPlaceholder: "Search by name, genre, platform or year",
    alertTitle: "Selected game",
    filterTitle: "Filter catalog",
    emptyTitle: "No results",
    emptyText: "Try another title, genre or platform.",
    closeDetail: "Close details",
    detailTitle: "Game details",
    platform: "Platform",
    genre: "Genre",
    release: "Release",
    duration: "Length",
    filters: {
      "score-desc": { label: "Top score", description: "Highest to lowest score" },
      "score-asc": { label: "Low score", description: "Lowest to highest score" },
      genre: { label: "Genre", description: "Grouped by game type" },
      alphabetic: { label: "A-Z", description: "Alphabetical order" },
    },
  },
};

const FILTER_IDS = ["score-desc", "score-asc", "genre", "alphabetic"];

function sortGames(games, filterId) {
  const sortedGames = [...games];

  if (filterId === "score-asc") {
    return sortedGames.sort((a, b) => a.score - b.score);
  }

  if (filterId === "genre") {
    return sortedGames.sort((a, b) => a.genre.localeCompare(b.genre) || a.title.localeCompare(b.title));
  }

  if (filterId === "alphabetic") {
    return sortedGames.sort((a, b) => a.title.localeCompare(b.title));
  }

  return sortedGames.sort((a, b) => b.score - a.score);
}

function searchGames(games, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return games;
  }

  return games.filter((game) => {
    const searchableText = `${game.title} ${game.genre} ${game.platform} ${game.releaseDate}`.toLowerCase();
    return searchableText.includes(normalizedQuery);
  });
}

export function Main() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("score-desc");
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("es");
  const insets = useSafeAreaInsets();
  const text = TEXTS[language];

    const visibleGames = useMemo(() => {
    const localizedGames = GAMES.map((game) => ({
      ...game,
      description: game.descriptions?.[language] || game.description,
    }));
    const searchedGames = searchGames(localizedGames, searchQuery);
    return sortGames(searchedGames, selectedFilter);
  }, [searchQuery, selectedFilter, language]);

  const currentFilter = text.filters[selectedFilter];

  function handleSelectGame(game) {
    Alert.alert(text.alertTitle, game.title);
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
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
          </Pressable>
        </View>

        <View style={styles.subtitleRow}>
          <Text style={styles.subtitle}>{text.subtitle}</Text>
          <Text style={styles.activeFilter}>{currentFilter?.label}</Text>
        </View>

        <View style={styles.languageRow}>
          {LANGUAGES.map((item) => {
            const isActive = item.id === language;
            return (
              <Pressable
                key={item.id}
                style={({ pressed }) => [styles.languageButton, isActive && styles.languageButtonActive, pressed && styles.pressed]}
                onPress={() => setLanguage(item.id)}
              >
                <Text style={[styles.languageText, isActive && styles.languageTextActive]}>{item.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder={text.searchPlaceholder}
          placeholderTextColor="#64748b"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
      </View>

      <FlatList
        data={visibleGames}
        extraData={`${selectedFilter}-${searchQuery}-${language}`}
        keyExtractor={(game) => game.slug}
        renderItem={({ item, index }) => (
          <GameCard game={item} index={index} onPress={() => handleSelectGame(item)} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>{text.emptyTitle}</Text>
            <Text style={styles.emptyText}>{text.emptyText}</Text>
          </View>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={isFilterVisible} animationType="fade" transparent>
        <Pressable style={styles.filterOverlay} onPress={() => setIsFilterVisible(false)}>
          <View style={styles.filterPanel}>
            <Text style={styles.filterTitle}>{text.filterTitle}</Text>
            {FILTER_IDS.map((filterId) => {
              const filter = text.filters[filterId];
              const isActive = filterId === selectedFilter;

              return (
                <Pressable
                  key={filterId}
                  style={({ pressed }) => [styles.filterOption, isActive && styles.filterOptionActive, pressed && styles.pressed]}
                  onPress={() => handleSelectFilter(filterId)}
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
            {selectedGame && <GameDetail game={selectedGame} labels={text} />}
            <Pressable style={styles.closeButton} onPress={() => setSelectedGame(null)}>
              <Text style={styles.closeButtonText}>{text.closeDetail}</Text>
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
    marginBottom: 16,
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
  menuLine: {
    backgroundColor: "#052e16",
    borderRadius: 2,
    height: 3,
    marginVertical: 2,
    width: 20,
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
  languageRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  languageButton: {
    alignItems: "center",
    backgroundColor: "#0b1220",
    borderColor: "#1f2a44",
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 9,
  },
  languageButtonActive: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  languageText: {
    color: "#94a3b8",
    fontSize: 13,
    fontWeight: "900",
  },
  languageTextActive: {
    color: "#052e16",
  },
  searchInput: {
    backgroundColor: "#0b1220",
    borderColor: "#1f2a44",
    borderRadius: 14,
    borderWidth: 1,
    color: "#f8fafc",
    fontSize: 15,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  list: {
    paddingBottom: 28,
    gap: 16,
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: "#101827",
    borderColor: "#1f2a44",
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  emptyTitle: {
    color: "#f8fafc",
    fontSize: 18,
    fontWeight: "900",
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: 14,
    marginTop: 6,
    textAlign: "center",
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