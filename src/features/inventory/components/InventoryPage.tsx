import { useInventory } from "../hooks";
import { InventoryTable } from "./InventoryTable";

export default function InventoryPage() {
    const { inventory, loading } = useInventory();

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Live Inventory</h1>
                    <p className="text-slate-500">Monitor stock levels across all locations.</p>
                </div>
            </div>

            <InventoryTable inventory={inventory} />
        </div>
    );
}
