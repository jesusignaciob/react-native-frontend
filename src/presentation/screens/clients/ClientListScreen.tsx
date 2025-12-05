import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useClients } from '../../hooks/useClients';
import { theme } from '@infrastructure/theme';
import { Client } from '../../../core/entities/Client';

type NavigationProp = StackNavigationProp<RootStackParamList, 'ClientDetail'>;

export const ClientListScreen: React.FC = () => {
    const navigation = useNavigation<NavigationProp>();
    const { clients, isLoading, searchClients } = useClients();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (text: string) => {
        setSearchQuery(text);
        searchClients(text);
    };

    const renderItem = ({ item }: { item: Client }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ClientDetail', { clientId: item.id })}
        >
            <View style={styles.cardHeader}>
                <Text style={styles.clientName}>{item.name}</Text>
                <Text style={styles.balance}>${item.totalBalance.toFixed(2)}</Text>
            </View>
            <Text style={styles.rif}>{item.rif}</Text>
            <Text style={styles.invoiceCount}>{item.invoices.length} Facturas pendientes</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar cliente..."
                    value={searchQuery}
                    onChangeText={handleSearch}
                />
            </View>

            {isLoading ? (
                <ActivityIndicator size="large" color={theme.colors.primary.main} style={styles.loader} />
            ) : (
                <FlatList
                    data={clients}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={<Text style={styles.emptyText}>No se encontraron clientes</Text>}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.default,
    },
    searchContainer: {
        padding: 16,
        backgroundColor: theme.colors.background.paper,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border.light,
    },
    searchInput: {
        backgroundColor: theme.colors.background.default,
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.border.light,
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: theme.colors.background.paper,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    clientName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
        flex: 1,
    },
    balance: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.error.main,
    },
    rif: {
        fontSize: 14,
        color: theme.colors.text.secondary,
        marginBottom: 8,
    },
    invoiceCount: {
        fontSize: 12,
        color: theme.colors.primary.main,
        fontWeight: '500',
    },
    loader: {
        marginTop: 20,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: theme.colors.text.secondary,
    },
});
