import { useState, useMemo } from "react";
import { useTrips } from "../hooks";
import { useLocations } from "@/features/locations/hooks";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Truck, User, MapPin, PackageCheck, Factory } from "lucide-react";
import { cn } from "@/lib/utils";

export default function InboundPage() {
    const navigate = useNavigate();
    const { trips, updateTrip } = useTrips();
    const { locations } = useLocations();

    const [currentStep, setCurrentStep] = useState(0);
    const [selectedDestinationId, setSelectedDestinationId] = useState<string>("");
    const [selectedTripId, setSelectedTripId] = useState<string>("");

    const selectedDestination = useMemo(() =>
        locations.find((l: any) => String(l.id) === selectedDestinationId),
        [locations, selectedDestinationId]);

    const activeTripsInbound = useMemo(() => {
        return trips.filter((t: any) =>
            t.status === "IN_PROGRESS" &&
            String(t.destination?.id) === selectedDestinationId
        );
    }, [trips, selectedDestinationId]);

    const selectedTrip = useMemo(() =>
        trips.find((t: any) => String(t.id) === selectedTripId),
        [trips, selectedTripId]);

    const handleSelectDestination = (id: string) => {
        setSelectedDestinationId(id);
        setCurrentStep(1);
        setSelectedTripId(""); // Reset trip if destination changes
    };

    const handleSelectTrip = (id: string) => {
        setSelectedTripId(id);
        setCurrentStep(2);
    };

    const handleMarkDelivered = async () => {
        if (!selectedTripId) return;

        await updateTrip({
            variables: {
                updateTripInput: {
                    id: parseInt(selectedTripId),
                    status: "DELIVERED"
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
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Inbound Operations</h1>
                    <p className="text-slate-500">Confirm and mark arriving trips as delivered.</p>
                </div>
            </div>

            <div className="space-y-6">
                {/* STEP 1: SELECT DESTINATION */}
                <Card className={cn("transition-all duration-300", currentStep === 0 ? "ring-2 ring-slate-900 shadow-lg" : "opacity-70 grayscale shadow-none")}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Factory className="h-5 w-5" /> 1. Select Destination Plant
                            </CardTitle>
                            <CardDescription>Identify which location is receiving the cargo.</CardDescription>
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
                                        onClick={() => handleSelectDestination(String(loc.id))}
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
                                Destination: {selectedDestination?.name}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* STEP 2: SELECT TRIP */}
                <Card className={cn("transition-all duration-300", currentStep === 1 ? "ring-2 ring-slate-900 shadow-lg" : currentStep < 1 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Truck className="h-5 w-5" /> 2. Select In-Progress Trip
                            </CardTitle>
                            <CardDescription>Active trips currently heading to {selectedDestination?.name || 'selected destination'}.</CardDescription>
                        </div>
                        {currentStep > 1 && (
                            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)} className="text-slate-500 h-8">Change</Button>
                        )}
                    </CardHeader>
                    <CardContent>
                        {currentStep === 1 ? (
                            <div className="grid grid-cols-1 gap-4 mt-2">
                                {activeTripsInbound.length > 0 ? (
                                    activeTripsInbound.map((trip: any) => (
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
                                                    <div className="font-semibold text-slate-900">From: {trip.origin?.name}</div>
                                                    <div className="text-sm text-slate-500 flex items-center gap-2">
                                                        <Truck className="h-3 w-3" /> {trip.vehicle?.plate} | <User className="h-3 w-3" /> {trip.driver?.name}
                                                    </div>
                                                </div>
                                            </div>
                                            <ArrowLeft className="h-4 w-4 rotate-180 text-slate-300 group-hover:text-slate-900" />
                                        </button>
                                    ))
                                ) : (
                                    <div className="py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                                        <p className="text-slate-500 text-sm">No in-progress trips found for this destination.</p>
                                    </div>
                                )}
                            </div>
                        ) : currentStep > 1 ? (
                            <div className="flex items-center gap-3 text-slate-700 font-medium py-1">
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                                Trip #{selectedTrip?.id} from {selectedTrip?.origin?.name}
                            </div>
                        ) : null}
                    </CardContent>
                </Card>

                {/* STEP 3: CONFIRM DELIVERY */}
                <Card className={cn("transition-all duration-300", currentStep === 2 ? "ring-2 ring-slate-900 shadow-lg" : currentStep < 2 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <PackageCheck className="h-5 w-5" /> 3. Confirm Delivery
                        </CardTitle>
                        <CardDescription>Final confirmation to close this trip as delivered.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {currentStep === 2 && (
                            <>
                                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex items-start gap-4 mt-2">
                                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-900 text-sm">Summary</div>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                            Trip <strong>#{selectedTrip?.id}</strong> from <strong>{selectedTrip?.origin?.name}</strong> has arrived at <strong>{selectedDestination?.name}</strong>.
                                            <br />
                                            Vehicle: <strong>{selectedTrip?.vehicle?.plate}</strong> | Driver: <strong>{selectedTrip?.driver?.name}</strong>.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-2">
                                    <Button
                                        onClick={handleMarkDelivered}
                                        className="h-12 px-8 bg-slate-900 text-white shadow-md hover:shadow-lg transition-all gap-2"
                                    >
                                        <PackageCheck className="h-5 w-5" /> Confirm Delivery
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
