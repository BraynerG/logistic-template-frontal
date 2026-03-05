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

interface Item {
    id?: number;
    name: string;
    sku: string;
    customAttributes?: any;
}

interface ItemDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: any) => void;
    initialData?: Item | null;
}

export function ItemDialog({ open, onOpenChange, onSubmit, initialData }: ItemDialogProps) {
    const form = useForm({
        defaultValues: {
            name: "",
            sku: "",
            customAttributesJson: "",
        },
    });

    useEffect(() => {
        if (initialData) {
            form.reset({
                name: initialData.name || "",
                sku: initialData.sku || "",
                customAttributesJson: initialData.customAttributes ? JSON.stringify(initialData.customAttributes, null, 2) : "",
            });
        } else {
            form.reset({
                name: "",
                sku: "",
                customAttributesJson: "",
            });
        }
    }, [initialData, form]);

    const handleSubmit = (values: any) => {
        let customAttributes = null;
        try {
            if (values.customAttributesJson) {
                customAttributes = JSON.parse(values.customAttributesJson);
            }
        } catch (e) {
            console.error("Invalid JSON in customAttributes");
        }

        onSubmit({
            name: values.name,
            sku: values.sku,
            customAttributes,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Edit Item" : "Add Item"}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Item Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Widget A" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="sku"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>SKU</FormLabel>
                                    <FormControl>
                                        <Input placeholder="WDG-001" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="customAttributesJson"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Custom Attributes (JSON)</FormLabel>
                                    <FormControl>
                                        <Input placeholder='{"color": "red"}' {...field} />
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
