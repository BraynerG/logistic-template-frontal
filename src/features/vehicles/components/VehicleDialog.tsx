import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Vehicle {
    id?: number;
    plate: string;
    type?: string;
    capacityKg?: number;
    capacityVolume?: number;
    owner?: string;
    status: string;
}

interface VehicleDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: any) => void;
    initialData?: Vehicle | null;
}

export function VehicleDialog({ open, onOpenChange, onSubmit, initialData }: VehicleDialogProps) {
    const form = useForm({
        defaultValues: {
            plate: "",
            type: "",
            capacityKg: 0,
            capacityVolume: 0,
            owner: "",
            status: "AVAILABLE",
        },
    });

    useEffect(() => {
        if (initialData) {
            form.reset({
                plate: initialData.plate || "",
                type: initialData.type || "",
                capacityKg: initialData.capacityKg || 0,
                capacityVolume: initialData.capacityVolume || 0,
                owner: initialData.owner || "",
                status: initialData.status || "AVAILABLE",
            });
        } else {
            form.reset({
                plate: "",
                type: "",
                capacityKg: 0,
                capacityVolume: 0,
                owner: "",
                status: "AVAILABLE",
            });
        }
    }, [initialData, form]);

    const handleSubmit = (values: any) => {
        onSubmit({
            ...values,
            capacityKg: parseFloat(values.capacityKg),
            capacityVolume: parseFloat(values.capacityVolume),
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Edit Vehicle" : "Add Vehicle"}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="plate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Plate</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ABC-1234" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="type"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Type</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Truck, Van..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Status</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="AVAILABLE">AVAILABLE</SelectItem>
                                                <SelectItem value="EN_ROUTE">EN_ROUTE</SelectItem>
                                                <SelectItem value="MAINTENANCE">MAINTENANCE</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="capacityKg"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Capacity (kg)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="capacityVolume"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Capacity (m³)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="owner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Owner</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Owner name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <Button type="submit">Save</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
