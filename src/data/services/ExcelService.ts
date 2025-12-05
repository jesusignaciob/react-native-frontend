import * as FileSystem from 'expo-file-system';
import { read, utils } from 'xlsx';
import { Platform } from 'react-native';
import { Client } from '../../core/entities/Client';
import { Invoice } from '../../core/entities/Invoice';

interface ExcelRow {
    nombre: string;
    'N° Doc': string | number;
    Fecha: string | number; // Excel date might be number
    'Días Crédito': number;
    'Días Vencido': number;
    Vencimiento: string;
    SALDO: number;
}

export class ExcelService {
    static async parseClients(uri: string): Promise<Client[]> {
        try {
            let workbook;

            if (Platform.OS === 'web') {
                // On web, we fetch the URI and get an array buffer
                const response = await fetch(uri);
                const arrayBuffer = await response.arrayBuffer();
                workbook = read(new Uint8Array(arrayBuffer), { type: 'array' });
            } else {
                // On native, we read as base64 string
                const fileContent = await FileSystem.readAsStringAsync(uri, {
                    encoding: FileSystem.EncodingType.Base64,
                });
                workbook = read(fileContent, { type: 'base64' });
            }

            // Try to find 'Reporte' sheet, otherwise use the first one
            let sheetName = workbook.SheetNames.find(name => name.toLowerCase() === 'reporte');
            if (!sheetName) {
                sheetName = workbook.SheetNames[0];
                console.warn('ExcelService: "Reporte" sheet not found, using first sheet:', sheetName);
            }

            const sheet = workbook.Sheets[sheetName];

            // Convert to array of arrays to find the header row
            const rawData = utils.sheet_to_json(sheet, { header: 1 }) as any[][];

            let headerRowIndex = -1;
            for (let i = 0; i < rawData.length; i++) {
                const row = rawData[i];
                // Check if this row looks like the header row
                const isHeader = row.some(cell => {
                    if (typeof cell !== 'string') return false;
                    const val = cell.toLowerCase().trim();
                    return val === 'nombre' || val === 'cliente' || val.includes('n° doc') || val.includes('doc');
                });

                if (isHeader) {
                    headerRowIndex = i;
                    break;
                }
            }

            if (headerRowIndex === -1) {
                console.error('ExcelService: Could not find header row');
                throw new Error('No se encontró la fila de encabezados (nombre, N° Doc, etc.)');
            }

            console.log('ExcelService: Header found at row:', headerRowIndex);

            // Convert to JSON starting from the header row
            const data = utils.sheet_to_json<ExcelRow>(sheet, { range: headerRowIndex });

            console.log('ExcelService: Parsed Data Length:', data.length);
            if (data.length > 0) {
                console.log('ExcelService: First Row Keys:', Object.keys(data[0]));
            }

            // Group by Client
            const clientsMap = new Map<string, Client>();

            data.forEach((row, index) => {
                if (!row.nombre) return; // Skip empty rows

                const clientName = row.nombre.trim();
                // Generate a simple ID based on name if no RIF available in excel
                const clientId = clientName.replace(/\s+/g, '-').toLowerCase();

                if (!clientsMap.has(clientId)) {
                    clientsMap.set(clientId, {
                        id: clientId,
                        name: clientName,
                        rif: 'N/A',
                        totalBalance: 0,
                        invoices: [],
                        contactInfo: {
                            address: 'Dirección no disponible',
                            phone: 'Teléfono no disponible',
                        },
                    });
                }

                const client = clientsMap.get(clientId)!;

                // Parse Invoice
                let dateStr = String(row.Fecha);
                // Handle Excel serial date if it's a number
                if (typeof row.Fecha === 'number') {
                    // Excel date to JS date conversion (approximate)
                    const date = new Date(Math.round((row.Fecha - 25569) * 86400 * 1000));
                    dateStr = date.toISOString().split('T')[0];
                }

                // Parse Balance (handle currency strings like "$ 1,200.00")
                let balance = 0;
                if (typeof row.SALDO === 'number') {
                    balance = row.SALDO;
                } else if (typeof row.SALDO === 'string') {
                    // Remove $ and , and convert to number
                    const cleanSaldo = (row.SALDO as string).replace(/[$,]/g, '').trim();
                    balance = parseFloat(cleanSaldo) || 0;
                }

                const invoice: Invoice = {
                    number: String(row['N° Doc']),
                    date: dateStr,
                    creditDays: Number(row['Días Crédito']) || 0,
                    daysOverdue: Number(row['Días Vencido']) || 0,
                    status: row.Vencimiento || 'Desconocido',
                    balance: balance,
                };

                client.invoices.push(invoice);
                client.totalBalance += invoice.balance;
            });

            return Array.from(clientsMap.values());
        } catch (error) {
            console.error('Error parsing Excel:', error);
            throw new Error('Error al procesar el archivo Excel');
        }
    }
}
