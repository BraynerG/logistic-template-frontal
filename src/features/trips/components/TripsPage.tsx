import { useNavigate } from "react-router-dom";
import { useTrips } from "../hooks";
import { TripTable } from "./TripTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function TripsPage() {
    const { trips, loading, removeTrip } = useTrips();
    const navigate = useNavigate();

    const handleCreate = () => {
        navigate("/orders/new");
    };

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this trip record?")) {
            removeTrip({ variables: { id } } as any);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Trips History</h1>
                    <p className="text-slate-500">Review past and ongoing logistical operations.</p>
                </div>
                <Button onClick={handleCreate} className="bg-slate-900 text-white">
                    <Plus className="mr-2 h-4 w-4" /> New Order
                </Button>
            </div>

            <TripTable
                trips={trips}
                onDelete={handleDelete}
                onEdit={(trip) => navigate(`/orders/new?id=${trip.id}`)}
            />
        </div>
    );
}
