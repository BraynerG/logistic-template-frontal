import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, Eye } from "lucide-react"

interface Trip {
    id: number;
    status: string;
    estimatedDeparture?: string;
    actualArrival?: string;
    origin?: { name: string };
    destination?: { name: string };
    vehicle?: { plate: string };
    driver?: { name: string };
}

interface TripTableProps {
    trips: Trip[];
    onView?: (trip: Trip) => void;
    onEdit?: (trip: Trip) => void;
    onDelete?: (id: number) => void;
}

export function TripTable({ trips, onView, onEdit, onDelete }: TripTableProps) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-700';
            case 'IN_TRANSIT': return 'bg-blue-100 text-blue-700';
            case 'COMPLETED': return 'bg-green-100 text-green-700';
            case 'CANCELLED': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="rounded-md border bg-white">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Origin / Destination</TableHead>
                        <TableHead>Vehicle / Driver</TableHead>
                        <TableHead>Departure</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {trips.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                                No trips found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        trips.map((trip) => (
                            <TableRow key={trip.id}>
                                <TableCell className="font-medium">#{trip.id}</TableCell>
                                <TableCell>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(trip.status)}`}>
                                        {trip.status}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="text-xs">
                                        <div className="font-semibold text-slate-700">{trip.origin?.name || "N/A"}</div>
                                        <div className="text-slate-400">→ {trip.destination?.name || "N/A"}</div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="text-xs">
                                        <div className="font-semibold text-slate-700">{trip.vehicle?.plate || "No Vehicle"}</div>
                                        <div className="text-slate-400">{trip.driver?.name || "No Driver"}</div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-xs text-slate-500">
                                    {trip.estimatedDeparture ? new Date(trip.estimatedDeparture).toLocaleDateString() : "TBD"}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="ghost" size="icon" onClick={() => onView?.(trip)}>
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => onEdit?.(trip)}>
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => onDelete?.(trip.id)}>
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
