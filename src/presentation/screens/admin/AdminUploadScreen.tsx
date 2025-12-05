import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { theme } from '@infrastructure/theme';
import { ExcelService } from '../../../data/services/ExcelService';
import { MockClientRepository } from '../../../data/repositories/MockClientRepository';
import { Client } from '../../../core/entities/Client';

export const AdminUploadScreen: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [parsedClients, setParsedClients] = useState<Client[]>([]);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleSelectFile = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'],
                copyToCacheDirectory: true,
            });

            if (result.canceled) return;

            const asset = result.assets[0];
            setFileName(asset.name);
            setIsLoading(true);

            try {
                const clients = await ExcelService.parseClients(asset.uri);
                setParsedClients(clients);
            } catch (error) {
                Alert.alert('Error', 'No se pudo procesar el archivo Excel. Verifique el formato.');
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        } catch (error) {
            console.error('Error picking document:', error);
            Alert.alert('Error', 'Error al seleccionar el archivo.');
        }
    };

    const handleSave = async () => {
        if (parsedClients.length === 0) return;

        setIsLoading(true);
        try {
            const repository = new MockClientRepository();
            await repository.saveClients(parsedClients);
            Alert.alert('Éxito', 'Datos actualizados correctamente.');
            setParsedClients([]);
            setFileName(null);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron guardar los datos.');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const totalBalance = parsedClients.reduce((sum, client) => sum + client.totalBalance, 0);

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Carga de Datos</Text>
                <Text style={styles.subtitle}>Sube el archivo Excel de Cuentas por Cobrar</Text>
            </View>

            <View style={styles.content}>
                <TouchableOpacity
                    style={styles.uploadButton}
                    onPress={handleSelectFile}
                    disabled={isLoading}
                >
                    <Text style={styles.uploadButtonText}>
                        {fileName ? 'Cambiar Archivo' : 'Seleccionar Excel'}
                    </Text>
                </TouchableOpacity>

                {fileName && (
                    <View style={styles.fileInfo}>
                        <Text style={styles.fileName}>{fileName}</Text>
                    </View>
                )}

                {isLoading && <ActivityIndicator size="large" color={theme.colors.primary.main} style={styles.loader} />}

                {parsedClients.length > 0 && (
                    <View style={styles.summaryContainer}>
                        <Text style={styles.summaryTitle}>Resumen de Carga</Text>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Clientes encontrados:</Text>
                            <Text style={styles.summaryValue}>{parsedClients.length}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Deuda Total:</Text>
                            <Text style={styles.summaryValue}>${totalBalance.toFixed(2)}</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={handleSave}
                            disabled={isLoading}
                        >
                            <Text style={styles.saveButtonText}>Procesar y Guardar</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background.default,
    },
    header: {
        padding: 20,
        backgroundColor: theme.colors.background.paper,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border.light,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: theme.colors.text.secondary,
    },
    content: {
        padding: 20,
    },
    uploadButton: {
        backgroundColor: theme.colors.primary.main,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    uploadButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    fileInfo: {
        alignItems: 'center',
        marginBottom: 20,
    },
    fileName: {
        fontSize: 14,
        color: theme.colors.text.secondary,
        fontStyle: 'italic',
    },
    loader: {
        marginVertical: 20,
    },
    summaryContainer: {
        backgroundColor: theme.colors.background.paper,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.colors.border.light,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
        marginBottom: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: 16,
        color: theme.colors.text.secondary,
    },
    summaryValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text.primary,
    },
    saveButton: {
        backgroundColor: theme.colors.success.main,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
