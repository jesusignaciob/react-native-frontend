import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Container, Card } from '../../components/common';
import { Header } from '../../components/layout';
import { theme } from '@infrastructure/theme';
import { RootStackParamList } from '../../navigation/AppNavigator';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

type ProductsListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

const ProductsListScreen: React.FC = () => {
  const navigation = useNavigation<ProductsListScreenNavigationProp>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setTimeout(() => {
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Producto 1',
          description: 'Esta es una descripción de producto de ejemplo',
          price: 29.99,
        },
        {
          id: '2',
          name: 'Producto 2',
          description: 'Otro producto de ejemplo con más detalles',
          price: 49.99,
        },
        {
          id: '3',
          name: 'Producto 3',
          description: 'Un tercer producto para demostración',
          price: 79.99,
        },
      ];
      setProducts(mockProducts);
      setLoading(false);
    }, 1000);
  };

  const handleProductPress = (productId: string) => {
    navigation.navigate('ProductDetail', { productId });
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity onPress={() => handleProductPress(item.id)}>
      <Card style={styles.productCard}>
        <View style={styles.productContent}>
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productDescription} numberOfLines={2}>
              {item.description}
            </Text>
            <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <Container>
      <Header title="Productos" />
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando productos...</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No hay productos disponibles</Text>
            </View>
          }
        />
      )}
    </Container>
  );
};

const styles = StyleSheet.create({
  listContent: {
    padding: theme.spacing.md,
  },
  productCard: {
    marginBottom: theme.spacing.md,
  },
  productContent: {
    flexDirection: 'row',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  productDescription: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  productPrice: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  loadingText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.secondary,
  },
});

export default ProductsListScreen;

