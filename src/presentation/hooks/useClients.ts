import { useState, useEffect, useCallback } from 'react';
import { Client } from '../../core/entities/Client';
import { MockClientRepository } from '../../data/repositories/MockClientRepository';

export const useClients = () => {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const repository = new MockClientRepository();

    const fetchClients = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await repository.getClients();
            setClients(data);
        } catch (err) {
            setError('Error al cargar clientes');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const searchClients = useCallback(async (query: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await repository.searchClients(query);
            setClients(data);
        } catch (err) {
            setError('Error al buscar clientes');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchClients();
    }, [fetchClients]);

    return {
        clients,
        isLoading,
        error,
        refreshClients: fetchClients,
        searchClients,
    };
};
