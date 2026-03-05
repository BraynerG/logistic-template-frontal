import { useState, useMemo } from "react";
import { useTrips } from "../hooks";
import { useVehicles } from "@/features/vehicles/hooks";
import { useDrivers } from "@/features/drivers/hooks";
import { useLocations } from "@/features/locations/hooks";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Truck, User, Calendar, MapPin, PlayCircle, Factory } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DispatchPage() {
    const navigate = useNavigate();
    const { trips, updateTrip } = useTrips();
    const { locations } = useLocations();
    const { vehicles } = useVehicles();
    const { drivers } = useDrivers();

    const [currentStep, setCurrentStep] = useState(0);
    const [selectedOriginId, setSelectedOriginId] = useState<string>("");
    const [selectedTripId, setSelectedTripId] = useState<string>("");
    const [vehicleId, setVehicleId] = useState<string>("");
    const [driverId, setDriverId] = useState<string>("");

    const today = new Date()

    const selectedOrigin = useMemo(() =>
        locations.find((l: any) => String(l.id) === selectedOriginId),
        [locations, selectedOriginId]);

    const pendingTripsToday = useMemo(() => {

        return trips.filter((t: any) =>
            t.status === "PENDING" &&
            String(t.origin?.id) === selectedOriginId
        );
    }, [trips, today, selectedOriginId]);

    const selectedTrip = useMemo(() =>
        trips.find((t: any) => String(t.id) === selectedTripId),
        [trips, selectedTripId]);

    const activeVehicle = useMemo(() =>
        vehicles.find((v: any) => String(v.id) === vehicleId),
        [vehicles, vehicleId]);

    const activeDriver = useMemo(() =>
        drivers.find((d: any) => String(d.id) === driverId),
        [drivers, driverId]);

    const handleSelectOrigin = (id: string) => {
        setSelectedOriginId(id);
        setCurrentStep(1);
        setSelectedTripId(""); // Reset trip if origin changes
    };

    const handleSelectTrip = (id: string) => {
        const trip = trips.find((t: any) => String(t.id) === id);
        if (trip) {
            setSelectedTripId(id);
            setVehicleId(String(trip.vehicle?.id || ""));
            setDriverId(String(trip.driver?.id || ""));
            setCurrentStep(2);
        }
    };

    const handleDispatch = async () => {
        if (!selectedTripId) return;

        await updateTrip({
            variables: {
                updateTripInput: {
                    id: parseInt(selectedTripId),
                    vehicleId: parseInt(vehicleId),
                    driverId: parseInt(driverId),
                    status: "IN_PROGRESS"
                }
            }
        } as any);

        navigate("/trips");
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dispatch Operations</h1>
                    <p className="text-slate-500">Fast-track today's orders into execution.</p>
                </div>
            </div>

            <div className="space-y-6">
                {/* STEP 1: SELECT ORIGIN */}
                <Card className={cn("transition-all duration-300", currentStep === 0 ? "ring-2 ring-slate-900 shadow-lg" : "opacity-70 grayscale shadow-none")}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Factory className="h-5 w-5" /> 1. Select Origin Plant
                            </CardTitle>
                            <CardDescription>Filtering trips by departure location.</CardDescription>
                        </div>
                        {currentStep > 0 && (
                            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(0)} className="text-slate-500 h-8">Change</Button>
                        )}
                    </CardHeader>
                    <CardContent>
                        {currentStep === 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                                {locations.map((loc: any) => (
                                    <button
                                        key={loc.id}
                                        onClick={() => handleSelectOrigin(String(loc.id))}
                                        className="flex flex-col p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all text-left group"
                                    >
                                        <span className="font-semibold text-slate-900">{loc.name}</span>
                                        <span className="text-xs text-slate-500 mt-1">{loc.address}</span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="flex items-center gap-3 text-slate-700 font-medium py-1">
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                                Origin: {selectedOrigin?.name}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* STEP 2: SELECT TRIP */}
                <Card className={cn("transition-all duration-300", currentStep === 1 ? "ring-2 ring-slate-900 shadow-lg" : currentStep < 1 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Calendar className="h-5 w-5" /> 2. Select Pending Trip
                            </CardTitle>
                            <CardDescription>Today's PENDING trips for {selectedOrigin?.name || 'selected origin'}.</CardDescription>
                        </div>
                        {currentStep > 1 && (
                            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)} className="text-slate-500 h-8">Change</Button>
                        )}
                    </CardHeader>
                    <CardContent>
                        {currentStep === 1 ? (
                            <div className="grid grid-cols-1 gap-4 mt-2">
                                {pendingTripsToday.length > 0 ? (
                                    pendingTripsToday.map((trip: any) => (
                                        <button
                                            key={trip.id}
                                            onClick={() => handleSelectTrip(String(trip.id))}
                                            className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all text-left group"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                                                    #{trip.id}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-slate-900">→ {trip.destination?.name}</div>
                                                    <div className="text-sm text-slate-500 flex items-center gap-2 lowercase">
                                                        <Calendar className="h-3 w-3" /> {new Date(trip.estimatedDeparture).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </div>
                                            </div>
                                            <ArrowLeft className="h-4 w-4 rotate-180 text-slate-300 group-hover:text-slate-900" />
                                        </button>
                                    ))
                                ) : (
                                    <div className="py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                                        <p className="text-slate-500 text-sm">No pending trips found for this origin today.</p>
                                    </div>
                                )}
                            </div>
                        ) : currentStep > 1 ? (
                            <div className="flex items-center gap-3 text-slate-700 font-medium py-1">
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                                Trip #{selectedTrip?.id} to {selectedTrip?.destination?.name}
                            </div>
                        ) : null}
                    </CardContent>
                </Card>

                {/* STEP 3: CONFIRM RESOURCES */}
                <Card className={cn("transition-all duration-300", currentStep === 2 ? "ring-2 ring-slate-900 shadow-lg" : currentStep < 2 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Truck className="h-5 w-5" /> 3. Resource Verification
                        </CardTitle>
                        <CardDescription>Final check of vehicle and driver before dispatch.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {currentStep === 2 && (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold uppercase text-slate-500 flex items-center gap-2">
                                            <Truck className="h-3 w-3" /> Vehicle
                                        </label>
                                        <Select onValueChange={setVehicleId} value={vehicleId}>
                                            <SelectTrigger className="h-12">
                                                <SelectValue placeholder="Select vehicle" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {vehicles.map((v: any) => (
                                                    <SelectItem key={v.id} value={String(v.id)}>{v.plate} ({v.type})</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold uppercase text-slate-500 flex items-center gap-2">
                                            <User className="h-3 w-3" /> Driver
                                        </label>
                                        <Select onValueChange={setDriverId} value={driverId}>
                                            <SelectTrigger className="h-12">
                                                <SelectValue placeholder="Select driver" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {drivers.map((d: any) => (
                                                    <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex items-start gap-4">
                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-900 text-sm">Summary</div>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                            Trip <strong>#{selectedTrip?.id}</strong> from <strong>{selectedOrigin?.name}</strong> to <strong>{selectedTrip?.destination?.name}</strong> will be dispatched using <strong>{activeVehicle?.plate || "N/A"}</strong> driven by <strong>{activeDriver?.name || "N/A"}</strong>.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-2">
                                    <Button
                                        onClick={handleDispatch}
                                        className="h-12 px-8 bg-slate-900 text-white shadow-md hover:shadow-lg transition-all gap-2"
                                        disabled={!vehicleId || !driverId}
                                    >
                                        <PlayCircle className="h-5 w-5" /> Confirm & Start
                                    </Button>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
