import { Client } from '../entities/Client';

export interface IClientRepository {
    getClients(): Promise<Client[]>;
    getClientById(id: string): Promise<Client | null>;
    searchClients(query: string): Promise<Client[]>;
}
