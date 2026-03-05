import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
    PlusCircle,
    Users,
    Factory,
    Truck,
    Contact,
    Box,
    Layers,
    Map,
    LayoutDashboard,
    PlayCircle,
    PackageCheck
} from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"

const navItems = [
    { title: "New Order", icon: PlusCircle, url: "/orders/new", highlight: true },
    { title: "Dashboard", icon: LayoutDashboard, url: "/" },
    { title: "Clients", icon: Users, url: "/clients" },
    { title: "Plants & Warehouses", icon: Factory, url: "/locations" },
    { title: "Vehicles", icon: Truck, url: "/vehicles" },
    { title: "Drivers", icon: Contact, url: "/drivers" },
    { title: "Items Catalog", icon: Box, url: "/items" },
    { title: "Live Inventory", icon: Layers, url: "/inventory" },
    { title: "Trips History", icon: Map, url: "/trips" },
    { title: "Dispatch", icon: PlayCircle, url: "/dispatch" },
    { title: "Inbound", icon: PackageCheck, url: "/inbound" },
]

export function AppSidebar() {
    const location = useLocation();

    return (
        <Sidebar collapsible="icon" className="border-r border-slate-200">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 px-4">
                        Logistics SaaS
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => (
                                <SidebarMenuItem key={item.title} className="mb-1">
                                    <SidebarMenuButton
                                        asChild
                                        isActive={location.pathname === item.url}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-2 transition-all duration-200",
                                            item.highlight
                                                ? "bg-slate-900 text-white hover:bg-slate-800 rounded-md font-medium"
                                                : "text-slate-600 hover:bg-slate-100"
                                        )}
                                    >
                                        <Link to={item.url}>
                                            <item.icon className={cn("h-5 w-5", item.highlight ? "text-white" : "text-slate-500")} />
                                            <span className="font-medium">{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}
