import { useState } from "react";
import { useClients } from "../hooks";
import { ClientTable } from "./ClientTable";
import { ClientDialog } from "./ClientDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ClientsPage() {
    const { clients, loading, createClient, updateClient, removeClient } = useClients();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState<any>(null);

    const handleCreate = () => {
        setSelectedClient(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (client: any) => {
        setSelectedClient(client);
        setIsDialogOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this client?")) {
            removeClient({ variables: { id } } as any);
        }
    };

    const handleSubmit = (data: any) => {
        if (selectedClient) {
            updateClient({
                variables: {
                    updateClientInput: {
                        id: selectedClient.id,
                        ...data
                    }
                }
            } as any);
        } else {
            createClient({
                variables: {
                    createClientInput: data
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
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Clients</h1>
                    <p className="text-slate-500">Manage your customer database.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Client
                </Button>
            </div>

            <ClientTable
                clients={clients}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <ClientDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleSubmit}
                initialData={selectedClient}
            />
        </div>
    );
}
