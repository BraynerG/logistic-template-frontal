import { useState } from "react";
import { useDrivers } from "../hooks";
import { DriverTable } from "./DriverTable";
import { DriverDialog } from "./DriverDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DriversPage() {
    const { drivers, loading, createDriver, updateDriver, removeDriver } = useDrivers();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedDriver, setSelectedDriver] = useState<any>(null);

    const handleCreate = () => {
        setSelectedDriver(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (driver: any) => {
        setSelectedDriver(driver);
        setIsDialogOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (confirm("Are you sure you want to delete this driver?")) {
            await removeDriver({ variables: { id } });
        }
    };

    const handleSubmit = async (data: any) => {
        if (selectedDriver) {
            // Update
            await updateDriver({
                variables: {
                    updateDriverInput: {
                        id: selectedDriver.id,
                        ...data
                    }
                }
            });
        } else {
            // Create
            await createDriver({
                variables: {
                    createDriverInput: data
                }
            });
        }
        setIsDialogOpen(false);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Drivers</h1>
                    <p className="text-slate-500">Manage your list of drivers.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Driver
                </Button>
            </div>

            <DriverTable
                drivers={drivers}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <DriverDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleSubmit}
                initialData={selectedDriver}
            />
        </div>
    );
}
