import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface HarvestLocation {
  id: string;
  latitude: number;
  longitude: number;
  species: string;
  harvestDate: string;
  quantity: string;
  farmer: string;
}

interface HarvestMapProps {
  locations: HarvestLocation[];
  center?: [number, number];
  zoom?: number;
}

export const HarvestMap: React.FC<HarvestMapProps> = ({ 
  locations, 
  center = [20.5937, 78.9629], // Center of India
  zoom = 6 
}) => {
  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {locations.map((location) => (
          <Marker
            key={location.id}
            position={[location.latitude, location.longitude]}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-emerald-800">{location.species}</h3>
                <p className="text-sm text-gray-600">
                  <strong>Harvested:</strong> {new Date(location.harvestDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Quantity:</strong> {location.quantity}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Farmer:</strong> {location.farmer}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};