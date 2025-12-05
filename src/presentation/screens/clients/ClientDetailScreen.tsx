import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { MockClientRepository } from '../../../data/repositories/MockClientRepository';
import { Client } from '../../../core/entities/Client';
import { theme } from '@infrastructure/theme';

type ClientDetailRouteProp = RouteProp<RootStackParamList, 'ClientDetail'>;

export const ClientDetailScreen: React.FC = () => {
    const route = useRoute<ClientDetailRouteProp>();
    const { clientId } = route.params;
    const [client, setClient] = useState<Client | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadClient = async () => {
            const repository = new MockClientRepository();
            const data = await repository.getClientById(clientId);
            setClient(data);
            setIsLoading(false);
        };
        loadClient();
    }, [clientId]);

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={theme.colors.primary.main} />
            </View>
        );
    }

    if (!client) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Cliente no encontrado</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.name}>{client.name}</Text>
                <Text style={styles.rif}>{client.rif}</Text>
                <View style={styles.balanceContainer}>
                    <Text style={styles.balanceLabel}>Saldo Total</Text>
                    <Text style={styles.balanceValue}>${client.totalBalance.toFixed(2)}</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Información de Contacto</Text>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Dirección:</Text>
                    <Text style={styles.value}>{client.contactInfo?.address || 'N/A'}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Teléfono:</Text>
                    <Text style={styles.value}>{client.contactInfo?.phone || 'N/A'}</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Facturas Pendientes</Text>
                {client.invoices.map((invoice) => (
                    <View key={invoice.number} style={styles.invoiceCard}>
                        <View style={styles.invoiceHeader}>
                            <Text style={styles.invoiceNumber}>Factura #{invoice.number}</Text>
                            <Text style={styles.invoiceDate}>{invoice.date}</Text>
                        </View>
                        <View style={styles.invoiceDetails}>
                            <View>
                                <Text style={styles.detailLabel}>Vencimiento</Text>
                                <Text style={[
                                    styles.status,
                                    invoice.daysOverdue > 0 ? styles.overdue : styles.current
                                ]}>
                                    {invoice.status}
                                </Text>
                            </View>
                            <View style={styles.amountContainer}>
                                <Text style={styles.detailLabel}>Saldo</Text>
                                <Text style={styles.invoiceAmount}>${invoice.balance.toFixed(2)}</Text>
                            </View>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.default,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        padding: 20,
        backgroundColor: theme.colors.background.paper,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border.light,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
        marginBottom: 4,
    },
    rif: {
        fontSize: 16,
        color: theme.colors.text.secondary,
        marginBottom: 16,
    },
    balanceContainer: {
        backgroundColor: theme.colors.background.default,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    balanceLabel: {
        fontSize: 14,
        color: theme.colors.text.secondary,
        marginBottom: 4,
    },
    balanceValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.error.main,
    },
    section: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
        marginBottom: 12,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    label: {
        width: 80,
        fontWeight: '600',
        color: theme.colors.text.secondary,
    },
    value: {
        flex: 1,
        color: theme.colors.text.primary,
    },
    invoiceCard: {
        backgroundColor: theme.colors.background.paper,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: theme.colors.border.light,
    },
    invoiceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border.light,
    },
    invoiceNumber: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
    },
    invoiceDate: {
        color: theme.colors.text.secondary,
    },
    invoiceDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailLabel: {
        fontSize: 12,
        color: theme.colors.text.secondary,
        marginBottom: 4,
    },
    status: {
        fontSize: 14,
        fontWeight: '500',
    },
    overdue: {
        color: theme.colors.error.main,
    },
    current: {
        color: theme.colors.success.main,
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    invoiceAmount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
    },
    errorText: {
        fontSize: 18,
        color: theme.colors.error.main,
        textAlign: 'center',
        marginTop: 40,
    },
});
