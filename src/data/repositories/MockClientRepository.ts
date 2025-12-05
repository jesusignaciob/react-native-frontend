import { Client } from '../../core/entities/Client';
import { IClientRepository } from '../../core/interfaces/IClientRepository';

const MOCK_CLIENTS: Client[] = [
    {
        id: '1',
        name: 'AGRO-ACERO M Y M CA',
        rif: 'J-12345678-9',
        totalBalance: 1415.20,
        invoices: [
            {
                number: '2947',
                date: '10/1/2025',
                creditDays: 15,
                daysOverdue: 0,
                status: 'Vence Hoy',
                balance: 1032.40,
            },
            {
                number: 'C308',
                date: '10/1/2025',
                creditDays: 25,
                daysOverdue: 0,
                status: 'No Vencido',
                balance: 382.80,
            },
        ],
        contactInfo: {
            address: 'Zona Industrial II',
            phone: '0414-1234567',
        },
    },
    {
        id: '2',
        name: 'CONCRETERA SAN JUDAS TADEO',
        rif: 'J-98765432-1',
        totalBalance: 792.00,
        invoices: [
            {
                number: 'C269',
                date: '9/26/2025',
                creditDays: 25,
                daysOverdue: 0,
                status: 'No Vencido',
                balance: 792.00,
            },
        ],
    },
    {
        id: '3',
        name: 'EPA PAN CENTER',
        rif: 'J-55555555-5',
        totalBalance: 4.30,
        invoices: [
            {
                number: '2301',
                date: '9/10/2025',
                creditDays: 15,
                daysOverdue: 21,
                status: 'De 16 a 30 Días de Vencido',
                balance: 4.30,
            },
        ],
    },
    {
        id: '4',
        name: 'FERRE TODO',
        rif: 'J-44444444-4',
        totalBalance: 332.80,
        invoices: [
            {
                number: 'C259',
                date: '9/18/2025',
                creditDays: 25,
                daysOverdue: 2,
                status: 'De 1 a 15 Días de Vencido',
                balance: 332.80,
            },
        ],
    },
];

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@clients_data';

export class MockClientRepository implements IClientRepository {
    async getClients(): Promise<Client[]> {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            if (jsonValue != null) {
                return JSON.parse(jsonValue);
            }
            // If no data in storage, return mock data
            return MOCK_CLIENTS;
        } catch (e) {
            console.error('Error reading clients from storage', e);
            return MOCK_CLIENTS;
        }
    }

    async saveClients(clients: Client[]): Promise<void> {
        try {
            const jsonValue = JSON.stringify(clients);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        } catch (e) {
            console.error('Error saving clients to storage', e);
            throw e;
        }
    }

    async getClientById(id: string): Promise<Client | null> {
        const clients = await this.getClients();
        const client = clients.find((c) => c.id === id);
        return client || null;
    }

    async searchClients(query: string): Promise<Client[]> {
        const clients = await this.getClients();
        const lowerQuery = query.toLowerCase();
        return clients.filter(
            (c) =>
                c.name.toLowerCase().includes(lowerQuery) ||
                (c.rif && c.rif.toLowerCase().includes(lowerQuery))
        );
    }
}
