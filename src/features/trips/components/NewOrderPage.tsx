import { useState, useMemo } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useTrips } from "../hooks";
import { useLocations } from "@/features/locations/hooks";
import { useVehicles } from "@/features/vehicles/hooks";
import { useDrivers } from "@/features/drivers/hooks";
import { useItems } from "@/features/items/hooks";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Plus, Trash2, ArrowLeft, CheckCircle2, Circle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
    { id: "origin", title: "Origin" },
    { id: "destination", title: "Destination & Time" },
    { id: "resources", title: "Resources" },
    { id: "items", title: "Cargo Items" }
];

export default function NewOrderPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const tripId = searchParams.get("id");
    const [currentStep, setCurrentStep] = useState(0);

    const { createTrip, updateTrip } = useTrips();
    const { locations } = useLocations();
    const { vehicles } = useVehicles();
    const { drivers } = useDrivers();
    const { items: inventoryItems } = useItems();

    const form = useForm({
        defaultValues: {
            originId: "",
            destinationId: "",
            vehicleId: "",
            driverId: "",
            estimatedDeparture: "",
            items: [{ itemId: "", quantity: 1 }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "items"
    });

    const onSubmit = async (data: any) => {
        const formattedData = {
            originLocationId: parseInt(data.originId),
            destinationLocationId: parseInt(data.destinationId),
            vehicleId: parseInt(data.vehicleId),
            driverId: parseInt(data.driverId),
            estimatedDeparture: data.estimatedDeparture ? new Date(data.estimatedDeparture).toString() : null,
            items: data.items.map((it: any) => ({
                itemId: parseInt(it.itemId),
                quantity: parseInt(it.quantity)
            }))
        };

        if (tripId) {
            updateTrip({ variables: { updateTripInput: { id: parseInt(tripId), ...formattedData } } } as any);
        } else {
            createTrip({ variables: { createTripInput: formattedData } } as any);
        }
        navigate("/trips");
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    const selectedOrigin = useMemo(() => locations.find((l: any) => String(l.id) === form.watch("originId")), [locations, form.watch("originId")]);
    const selectedDest = useMemo(() => locations.find((l: any) => String(l.id) === form.watch("destinationId")), [locations, form.watch("destinationId")]);
    const selectedVehicle = useMemo(() => vehicles.find((v: any) => String(v.id) === form.watch("vehicleId")), [vehicles, form.watch("vehicleId")]);
    const selectedDriver = useMemo(() => drivers.find((d: any) => String(d.id) === form.watch("driverId")), [drivers, form.watch("driverId")]);

    const renderStepHeader = (index: number, title: string) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;

        return (
            <div key={index} className="flex items-center gap-2">
                {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                    <Circle className={cn("h-5 w-5", isActive ? "text-slate-900 fill-slate-900" : "text-slate-300")} />
                )}
                <span className={cn("text-sm font-medium", isActive ? "text-slate-900" : "text-slate-500")}>
                    {title}
                </span>
                {index < STEPS.length - 1 && <ChevronRight className="h-4 w-4 text-slate-300" />}
            </div>
        );
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">{tripId ? "Edit Order" : "New Order"}</h1>
                    <p className="text-slate-500">Progressive planning for your logistical trip.</p>
                </div>
            </div>

            <div className="flex items-center gap-6 mb-12 overflow-x-auto pb-4 border-b border-slate-100">
                {STEPS.map((step, idx) => renderStepHeader(idx, step.title))}
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* STEP 1: ORIGIN */}
                    <Card className={cn("transition-all duration-300", currentStep === 0 ? "ring-2 ring-slate-900" : "opacity-70 grayscale shadow-none")}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">1. Origin Location</CardTitle>
                            {currentStep > 0 && (
                                <Button variant="ghost" size="sm" onClick={() => setCurrentStep(0)} className="text-slate-500 h-8">Edit</Button>
                            )}
                        </CardHeader>
                        <CardContent>
                            {currentStep === 0 ? (
                                <FormField
                                    control={form.control}
                                    name="originId"
                                    render={({ field }) => (
                                        <FormItem>
                                            <Select
                                                onValueChange={(val) => {
                                                    field.onChange(val);
                                                    nextStep();
                                                }}
                                                value={String(field.value)}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="h-12"><SelectValue placeholder="Where are we departing from?" /></SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {locations.map((loc: any) => <SelectItem key={loc.id} value={String(loc.id)}>{loc.name} - {loc.address}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            ) : (
                                <div className="text-slate-700 font-medium pb-2">
                                    {selectedOrigin ? `${selectedOrigin.name} (${selectedOrigin.address})` : "Not selected"}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* STEP 2: DESTINATION & TIME */}
                    <Card className={cn("transition-all duration-300", currentStep === 1 ? "ring-2 ring-slate-900" : currentStep < 1 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">2. Destination & Departure</CardTitle>
                            {currentStep > 1 && (
                                <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)} className="text-slate-500 h-8">Edit</Button>
                            )}
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {currentStep === 1 ? (
                                <>
                                    <FormField
                                        control={form.control}
                                        name="destinationId"
                                        render={({ field }) => (
                                            <FormItem>
                                                <Select onValueChange={field.onChange} value={String(field.value)}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-12"><SelectValue placeholder="Where is the delivery going?" /></SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {locations.map((loc: any) => <SelectItem key={loc.id} value={String(loc.id)}>{loc.name} - {loc.address}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="estimatedDeparture"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input type="date" className="h-12" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <Button
                                        type="button"
                                        onClick={nextStep}
                                        disabled={!form.watch("destinationId") || !form.watch("estimatedDeparture")}
                                        className="w-full bg-slate-900 text-white"
                                    >
                                        Continue
                                    </Button>
                                </>
                            ) : currentStep > 1 ? (
                                <div className="space-y-1">
                                    <div className="text-slate-700 font-medium">To: {selectedDest?.name || "Not selected"}</div>
                                    <div className="text-sm text-slate-500">Departure: {form.watch("estimatedDeparture") ? new Date(form.watch("estimatedDeparture")).toLocaleString() : "TBD"}</div>
                                </div>
                            ) : null}
                        </CardContent>
                    </Card>

                    {/* STEP 3: RESOURCES */}
                    <Card className={cn("transition-all duration-300", currentStep === 2 ? "ring-2 ring-slate-900" : currentStep < 2 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">3. Vehicle & Driver</CardTitle>
                            {currentStep > 2 && (
                                <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)} className="text-slate-500 h-8">Edit</Button>
                            )}
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {currentStep === 2 ? (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="vehicleId"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <Select onValueChange={field.onChange} value={String(field.value)}>
                                                        <FormControl>
                                                            <SelectTrigger className="h-12"><SelectValue placeholder="Assign Vehicle" /></SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            {vehicles.map((v: any) => <SelectItem key={v.id} value={String(v.id)}>{v.plate} ({v.type})</SelectItem>)}
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="driverId"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <Select onValueChange={field.onChange} value={String(field.value)}>
                                                        <FormControl>
                                                            <SelectTrigger className="h-12"><SelectValue placeholder="Assign Driver" /></SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            {drivers.map((d: any) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        onClick={nextStep}
                                        disabled={!form.watch("vehicleId") || !form.watch("driverId")}
                                        className="w-full bg-slate-900 text-white"
                                    >
                                        Continue
                                    </Button>
                                </>
                            ) : currentStep > 2 ? (
                                <div className="space-y-1">
                                    <div className="text-slate-700 font-medium">Vehicle: {selectedVehicle?.plate || "N/A"} | Driver: {selectedDriver?.name || "N/A"}</div>
                                </div>
                            ) : null}
                        </CardContent>
                    </Card>

                    {/* STEP 4: CARGO ITEMS */}
                    <Card className={cn("transition-all duration-300", currentStep === 3 ? "ring-2 ring-slate-900" : currentStep < 3 ? "opacity-30 border-dashed" : "opacity-70 grayscale shadow-none")}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">4. Cargo Items</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {currentStep === 3 ? (
                                <>
                                    {fields.map((field, index) => (
                                        <div key={field.id} className="flex gap-4 items-end bg-slate-50 p-4 rounded-lg">
                                            <FormField
                                                control={form.control}
                                                name={`items.${index}.itemId`}
                                                render={({ field }) => (
                                                    <FormItem className="flex-1">
                                                        <Select onValueChange={field.onChange} value={String(field.value)}>
                                                            <FormControl>
                                                                <SelectTrigger className="bg-white"><SelectValue placeholder="Select item" /></SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {inventoryItems.map((it: any) => <SelectItem key={it.id} value={String(it.id)}>{it.name} ({it.sku})</SelectItem>)}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name={`items.${index}.quantity`}
                                                render={({ field }) => (
                                                    <FormItem className="w-24">
                                                        <FormControl>
                                                            <Input type="number" min="1" className="bg-white" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="text-red-500 hover:text-red-700">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                    <Button type="button" variant="outline" size="sm" onClick={() => append({ itemId: "", quantity: 1 })} className="w-full dashed border-slate-300 text-slate-500">
                                        <Plus className="mr-2 h-4 w-4" /> Add Another Item
                                    </Button>
                                </>
                            ) : currentStep > 3 ? (
                                <div className="text-slate-600 italic">Items configured.</div>
                            ) : null}
                        </CardContent>
                    </Card>

                    {/* NAVIGATION BUTTONS */}
                    <div className="flex justify-between pt-8">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            className="w-32"
                        >
                            Back
                        </Button>
                        {currentStep === STEPS.length - 1 && (
                            <Button type="submit" className="w-48 bg-slate-900 text-white shadow-lg hover:shadow-xl transition-all">
                                Complete Order
                            </Button>
                        )}
                    </div>
                </form>
            </Form>
        </div>
    );
}
