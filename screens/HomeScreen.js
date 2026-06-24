import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
} from "react-native";

export default function HomeScreen({ navigation }) {
  const [drawerVisible, setDrawerVisible] = useState(false);

  const menuItems = [
    { title: "📅 Date Picker", screen: "DatePicker" },
    { title: "📂 Dropdown", screen: "Dropdown" },
    { title: "🔍 Search Bar", screen: "SearchBar" },
    { title: "⏳ Loader", screen: "Loader" },
    { title: "🔔 Toast", screen: "Toast" },
    { title: "🪪 Card", screen: "Card" },
    { title: "🌙 Theme Switch", screen: "Theme" },
    { title: "🔐 OTP Input", screen: "OTPInputScreen" },
    { title: "📱 Modal Popup", screen: "ModalScreen" },
    { title: "📂 Accordion", screen: "AccordionScreen" },
    { title: "🖼️ Image Picker", screen: "ImagePickerScreen" },
    { title: "📱 Bottom Sheet", screen: "BottomSheetScreen" },
    { title: "⭐ Rating", screen: "RatingScreen" },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate(item.screen)}
      activeOpacity={0.8}
    >
      <Text style={styles.cardText}>{item.title}</Text>

      <View style={styles.arrowContainer}>
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setDrawerVisible(true)}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={styles.topTitle}>UI Components Kit</Text>
        </View>

        <View style={{ width: 30 }} />
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          React Native UI Kit
        </Text>

        <Text style={styles.heroSubtitle}>
          Reusable • Clean • Expo Compatible
        </Text>

        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>13</Text>
          <Text style={styles.statsText}>
            Components Included
          </Text>
        </View>

        <View style={styles.versionBadge}>
          <Text style={styles.versionText}>
            Version 1.0
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Available Components
      </Text>

      {/* Component List */}
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.screen}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      />

      {/* Drawer */}
      <Modal
        visible={drawerVisible}
        transparent
        animationType="slide"
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setDrawerVisible(false)}
        >
          <View style={styles.drawer}>
            <View style={styles.drawerHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>UI</Text>
              </View>

              <Text style={styles.drawerTitle}>
                React Native UI Kit
              </Text>

              <Text style={styles.drawerSubtitle}>
                13 Reusable Components
              </Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {[
                "🏠 Dashboard",
                "📦 Components",
                "📷 Screenshots",
                "📄 Documentation",
                "⭐ Ratings",
                "⚙️ Settings",
              ].map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.drawerItem}
                >
                  <Text style={styles.drawerText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => setDrawerVisible(false)}
            >
              <Text style={styles.logoutText}>
                🚪 Close Menu
              </Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 55,
    marginBottom: 15,
  },

  menuIcon: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
  },

  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    fontSize: 24,
    marginRight: 8,
  },

  topTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    textAlign:"center"
  },

  hero: {
    backgroundColor: "#007AFF",
    marginHorizontal: 20,
    borderRadius: 24,
    padding: 25,
    marginBottom: 20,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  heroSubtitle: {
    color: "#EAEAEA",
    marginTop: 8,
    fontSize: 15,
  },

  heroDescription: {
    color: "#FFFFFF",
    marginTop: 12,
    lineHeight: 22,
    opacity: 0.9,
  },

  statsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    alignItems: "center",
  },

  statsNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#007AFF",
  },

  statsText: {
    color: "#555",
    marginTop: 3,
  },

  versionBadge: {
    alignSelf: "center",
    marginTop: 15,
    backgroundColor: "#005FD1",
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
  },

  versionText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginHorizontal: 20,
    marginBottom: 12,
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 18,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 4,
  },

  cardText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#333",
  },

  arrowContainer: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EAF3FF",
    justifyContent: "center",
    alignItems: "center",
  },

  arrow: {
    fontSize: 22,
    color: "#007AFF",
    fontWeight: "bold",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  drawer: {
    width: "75%",
    height: "100%",
    backgroundColor: "#FFFFFF",
  },

  drawerHeader: {
    backgroundColor: "#007AFF",
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 30,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  avatarText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007AFF",
  },

  drawerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  drawerSubtitle: {
    color: "#EAEAEA",
    marginTop: 6,
  },

  drawerItem: {
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  drawerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },

  logoutButton: {
    margin: 20,
    backgroundColor: "#FF3B30",
    padding: 15,
    borderRadius: 12,
  },

  logoutText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
});