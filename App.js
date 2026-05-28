import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  SafeAreaView,
} from "react-native";

/* ===== DATA ===== */
const DATA = [
  { id: "1", title: "Termux Basics", desc: "Learn basic commands" },
  { id: "2", title: "Cyber Tools", desc: "Security tools guide" },
  { id: "3", title: "Hacking Ethics", desc: "Legal security learning" },
  { id: "4", title: "Linux Commands", desc: "Full terminal guide" },
];

/* ===== MAIN APP ===== */
export default function App() {
  const [tab, setTab] = useState("home");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filteredData = DATA.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFav = (item) => {
    if (favorites.find((f) => f.id === item.id)) {
      setFavorites(favorites.filter((f) => f.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc}>{item.desc}</Text>
      </View>

      <TouchableOpacity onPress={() => toggleFav(item)}>
        <Text style={styles.fav}>
          {favorites.find((f) => f.id === item.id) ? "💔" : "❤️"}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <Text style={styles.header}>Cyber Guide App ⚡</Text>

      {/* SEARCH */}
      {tab === "home" && (
        <TextInput
          placeholder="Search..."
          placeholderTextColor="#888"
          style={styles.search}
          value={search}
          onChangeText={setSearch}
        />
      )}

      {/* CONTENT */}
      {tab === "home" && (
        <FlatList data={filteredData} renderItem={renderItem} />
      )}

      {tab === "fav" && (
        <FlatList data={favorites} renderItem={renderItem} />
      )}

      {tab === "settings" && (
        <View style={styles.center}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.desc}>Dark Mode Enabled 🌙</Text>
        </View>
      )}

      {/* BOTTOM NAV */}
      <View style={styles.nav}>
        <NavButton title="Home" active={tab === "home"} onPress={() => setTab("home")} />
        <NavButton title="Fav" active={tab === "fav"} onPress={() => setTab("fav")} />
        <NavButton title="Settings" active={tab === "settings"} onPress={() => setTab("settings")} />
      </View>
    </SafeAreaView>
  );
}

/* ===== NAV BUTTON ===== */
const NavButton = ({ title, active, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.navBtn}>
    <Text style={{ color: active ? "#00ffcc" : "#888" }}>{title}</Text>
  </TouchableOpacity>
);

/* ===== STYLES ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
  },
  header: {
    color: "#00ffcc",
    fontSize: 22,
    textAlign: "center",
    marginVertical: 10,
    fontWeight: "bold",
  },
  search: {
    backgroundColor: "#1a1a1a",
    margin: 10,
    padding: 10,
    borderRadius: 10,
    color: "#fff",
  },
  card: {
    backgroundColor: "#1a1a1a",
    margin: 10,
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  desc: {
    color: "#aaa",
    fontSize: 12,
  },
  fav: {
    fontSize: 22,
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#222",
  },
  navBtn: {
    padding: 10,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});