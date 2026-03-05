import { useState } from "react";
import { useLocations } from "../hooks";
import { LocationTable } from "./LocationTable";
import { LocationDialog } from "./LocationDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function LocationsPage() {
    const { locations, loading, createLocation, updateLocation, removeLocation } = useLocations();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState<any>(null);

    const handleCreate = () => {
        setSelectedLocation(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (location: any) => {
        setSelectedLocation(location);
        setIsDialogOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this location?")) {
            removeLocation({ variables: { id } } as any);
        }
    };

    const handleSubmit = (data: any) => {
        if (selectedLocation) {
            updateLocation({
                variables: {
                    updateLocationInput: {
                        id: selectedLocation.id,
                        ...data
                    }
                }
            } as any);
        } else {
            createLocation({
                variables: {
                    createLocationInput: data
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
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Plants & Warehouses</h1>
                    <p className="text-slate-500">Manage your shipping and receiving locations.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white">
                    <Plus className="mr-2 h-4 w-4" /> Add Location
                </Button>
            </div>

            <LocationTable
                locations={locations}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <LocationDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={handleSubmit}
                initialData={selectedLocation}
            />
        </div>
    );
}
