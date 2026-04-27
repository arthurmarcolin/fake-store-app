import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import api from "../src/api";

const categories = [
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);

  function formatPrice(price) {
    return price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  async function loadProducts(category = "") {
    try {
      setLoading(true);

      const endpoint = category
        ? `/products/category/${category}`
        : "/products";

      const response = await api.get(endpoint);
      setProducts(response.data);
    } catch (error) {
      Alert.alert("Erro", "Falha ao carregar produtos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function selectCategory(category) {
    setSelectedCategory(category);
    loadProducts(category);
  }

  function clearFilter() {
    setSelectedCategory("");
    loadProducts();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.replace("Login")}>
          <Text style={styles.headerButton}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Home</Text>

        <TouchableOpacity onPress={() => navigation.navigate("GroupInfo")}>
          <Text style={styles.headerButton}>Info</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
  <View style={styles.filterRow}>
    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedCategory === "electronics" && styles.filterButtonSelected,
      ]}
      onPress={() => selectCategory("electronics")}
    >
      <Text
        style={[
          styles.filterText,
          selectedCategory === "electronics" && styles.filterTextSelected,
        ]}
      >
        electronics
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedCategory === "jewelery" && styles.filterButtonSelected,
      ]}
      onPress={() => selectCategory("jewelery")}
    >
      <Text
        style={[
          styles.filterText,
          selectedCategory === "jewelery" && styles.filterTextSelected,
        ]}
      >
        jewelery
      </Text>
    </TouchableOpacity>
  </View>

  <View style={styles.filterRow}>
    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedCategory === "men's clothing" && styles.filterButtonSelected,
      ]}
      onPress={() => selectCategory("men's clothing")}
    >
      <Text
        style={[
          styles.filterText,
          selectedCategory === "men's clothing" && styles.filterTextSelected,
        ]}
      >
        men's clothing
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedCategory === "women's clothing" && styles.filterButtonSelected,
      ]}
      onPress={() => selectCategory("women's clothing")}
    >
      <Text
        style={[
          styles.filterText,
          selectedCategory === "women's clothing" && styles.filterTextSelected,
        ]}
      >
        women's clothing
      </Text>
    </TouchableOpacity>
  </View>

  <TouchableOpacity style={styles.clearButton} onPress={clearFilter}>
    <Text style={styles.clearButtonText}>Limpar filtro</Text>
  </TouchableOpacity>
</View>

      {loading ? (
        <ActivityIndicator size="large" color="#0D6EFD" style={styles.loading} />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("ProductDetails", { id: item.id })
              }
            >
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={styles.info}>
                <Text style={styles.name}>{item.title}</Text>
                <Text style={styles.price}>{formatPrice(item.price)}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#0D6EFD",
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  headerButton: {
    color: "#fff",
    fontWeight: "bold",
  },
  filters: {
    padding: 12,
  },
  filterRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  gap: 8,
  marginBottom: 8,
  },
  filterButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#0D6EFD",
    borderRadius: 8,
    padding: 10,
  },
  filterButtonSelected: {
    backgroundColor: "#0D6EFD",
  },
  filterText: {
    color: "#0D6EFD",
    textAlign: "center",
  },
  filterTextSelected: {
    color: "#fff",
  },
  clearButton: {
    backgroundColor: "#0D6EFD",
    padding: 12,
    borderRadius: 8,
    width: "100%"
  },
  clearButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  loading: {
    marginTop: 40,
  },
  list: {
    padding: 12,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#F4F8FF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#D6E6FF",
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#111",
  },
  price: {
    marginTop: 8,
    color: "#0D6EFD",
    fontWeight: "bold",
    fontSize: 16,
  },
});