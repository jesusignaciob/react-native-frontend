import { Invoice } from './Invoice';

export interface Client {
    id: string; // Unique identifier (can be RIF or generated)
    name: string; // nombre
    rif?: string; // RIF (optional if not in excel, but good to have)
    contactInfo?: {
        phone?: string;
        address?: string;
        email?: string;
    };
    invoices: Invoice[];
    totalBalance: number; // Calculated from invoices
}
