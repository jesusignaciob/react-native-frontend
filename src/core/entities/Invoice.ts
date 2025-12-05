export interface Invoice {
    number: string; // N° Doc
    date: string; // Fecha
    creditDays: number; // Días Crédito
    daysOverdue: number; // Días Vencido
    status: string; // Vencimiento (e.g., "Vence Hoy", "No Vencido")
    balance: number; // SALDO
}
