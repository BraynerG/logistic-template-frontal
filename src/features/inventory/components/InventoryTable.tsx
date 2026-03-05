import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

interface Inventory {
    id: number;
    item?: {
        name: string;
        sku: string;
    };
    location?: {
        name: string;
    };
    quantity: number;
    updatedAt: string;
}

interface InventoryTableProps {
    inventory: Inventory[];
}

export function InventoryTable({ inventory }: InventoryTableProps) {
    return (
        <div className="rounded-md border bg-white">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>SKU</TableHead>
                        <TableHead>Item Name</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead className="text-right">Last Updated</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {inventory.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                                No inventory records found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        inventory.map((record) => (
                            <TableRow key={record.id}>
                                <TableCell className="font-medium text-slate-600 font-mono text-xs">{record.item?.sku}</TableCell>
                                <TableCell>{record.item?.name}</TableCell>
                                <TableCell>{record.location?.name}</TableCell>
                                <TableCell>
                                    <span className={`font-bold ${record.quantity < 10 ? 'text-red-600' : 'text-slate-900'}`}>
                                        {record.quantity}
                                    </span>
                                </TableCell>
                                <TableCell className="text-right text-xs text-slate-400">
                                    {new Date(record.updatedAt).toLocaleString()}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
