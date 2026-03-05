import { useState } from "react";
import { useVehicles } from "../hooks";
import { VehicleTable } from "./VehicleTable";
import { VehicleDialog } from "./VehicleDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function VehiclesPage() {
    const { vehicles, loading, createVehicle, updateVehicle, removeVehicle } = useVehicles();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState<any>(null);

    const handleCreate = () => {
        setSelectedVehicle(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (vehicle: any) => {
        setSelectedVehicle(vehicle);
        setIsDialogOpen(true);
    };

    const handleDelete = async (id: number) => {
        if (confirm("Are you sure you want to delete this vehicle?")) {
            await removeVehicle({ variables: { id } });
        }
    };

    const handleSubmit = async (data: any) => {
        if (selectedVehicle) {
            // Update
            await updateVehicle({
                variables: {
                    updateVehicleInput: {
                        id: selectedVehicle.id,
                        ...data
                    }
                }
            });
        } else {
            // Create
            await createVehicle({
                variables: {
                    createVehicleInput: data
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
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Vehicles</h1>
                    <p className="text-slate-500">Manage your fleet of vehicles.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Vehicle
                </Button>
            </div>

            <VehicleTable
                vehicles={vehicles}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <VehicleDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleSubmit}
                initialData={selectedVehicle}
            />
        </div>
    );
}
