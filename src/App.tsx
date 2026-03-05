import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ApolloProviderWrapper } from './lib/apollo-client';

// Placeholder components for features
const Dashboard = () => <div className="p-4 bg-white rounded-lg shadow-sm border">Welcome to the Logistics SaaS Dashboard</div>;
import Clients from './features/clients/components/ClientsPage';
import Locations from './features/locations/components/LocationsPage';
import Vehicles from './features/vehicles/components/VehiclesPage';
import Drivers from './features/drivers/components/DriversPage';
import Items from './features/items/components/ItemsPage';
import Inventory from './features/inventory/components/InventoryPage';
import Trips from './features/trips/components/TripsPage';
import NewOrder from './features/trips/components/NewOrderPage';
import Dispatch from './features/trips/components/DispatchPage';
import Inbound from './features/trips/components/InboundPage';

function App() {
  return (
    <ApolloProviderWrapper>
      <Router>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders/new" element={<NewOrder />} />
            <Route path="/dispatch" element={<Dispatch />} />
            <Route path="/inbound" element={<Inbound />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/items" element={<Items />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/trips" element={<Trips />} />
          </Routes>
        </DashboardLayout>
      </Router>
    </ApolloProviderWrapper>
  );
}

export default App;
