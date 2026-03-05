import { useState } from "react";
import { useItems } from "../hooks";
import { ItemTable } from "./ItemTable";
import { ItemDialog } from "./ItemDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ItemsPage() {
    const { items, loading, createItem, updateItem, removeItem } = useItems();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<any>(null);

    const handleCreate = () => {
        setSelectedItem(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (item: any) => {
        setSelectedItem(item);
        setIsDialogOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            removeItem({ variables: { id } } as any);
        }
    };

    const handleSubmit = (data: any) => {
        if (selectedItem) {
            updateItem({
                variables: {
                    updateItemInput: {
                        id: selectedItem.id,
                        ...data
                    }
                }
            } as any);
        } else {
            createItem({
                variables: {
                    createItemInput: data
                }
            } as any);
        }
        setIsDialogOpen(false);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Items Catalog</h1>
                    <p className="text-slate-500">Manage your product items and SKUs.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Item
                </Button>
            </div>

            <ItemTable
                items={items}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <ItemDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleSubmit}
                initialData={selectedItem}
            />
        </div>
    );
}
