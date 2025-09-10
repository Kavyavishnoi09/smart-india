import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import localforage from 'localforage';
import { MapPin, Camera, Wifi, WifiOff } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface HarvestFormProps {
  onSubmit?: (data: any) => void;
}

export const HarvestForm: React.FC<HarvestFormProps> = ({ onSubmit }) => {
  const [gps, setGps] = useState({ lat: '', lng: '' });
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const getCurrentLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGps({ 
            lat: pos.coords.latitude.toFixed(6), 
            lng: pos.coords.longitude.toFixed(6) 
          });
          setLocationLoading(false);
        },
        () => {
          alert('Unable to retrieve your location');
          setLocationLoading(false);
        }
      );
    }
  };

  const validationSchema = Yup.object({
    species: Yup.string().required('Species is required'),
    harvestDate: Yup.date().required('Harvest date is required'),
    quantity: Yup.number().positive('Quantity must be positive').required('Quantity is required'),
    collectionMethod: Yup.string().required('Collection method is required'),
  });

  const formik = useFormik({
    initialValues: {
      species: '',
      location: '',
      harvestDate: new Date().toISOString().split('T')[0],
      quantity: '',
      unit: 'kg',
      collectionMethod: '',
      qualityNotes: '',
      weatherConditions: '',
      images: null as File | null,
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const submitData = {
        ...values,
        location: gps.lat && gps.lng ? `${gps.lat}, ${gps.lng}` : values.location,
        timestamp: new Date().toISOString(),
        id: Date.now().toString(),
      };

      try {
        if (isOnline) {
          // In a real app, this would be an API call
          console.log('Submitting to server:', submitData);
          if (onSubmit) onSubmit(submitData);
        } else {
          // Store offline
          await localforage.setItem(`harvest_${submitData.id}`, submitData);
          console.log('Stored offline:', submitData);
        }
        
        alert('Harvest recorded successfully!');
        resetForm();
        setGps({ lat: '', lng: '' });
      } catch (error) {
        alert('Failed to record harvest');
      }
    },
  });

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <Card title="Record New Harvest" subtitle="Enter details about your herb collection">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          {isOnline ? (
            <>
              <Wifi className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">Online</span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-orange-600">Offline - Data will sync when connected</span>
            </>
          )}
        </div>
      </div>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="species" className="block text-sm font-medium text-gray-700 mb-2">
              Plant Species *
            </label>
            <select
              id="species"
              name="species"
              value={formik.values.species}
              onChange={formik.handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">Select species</option>
              <option value="ashwagandha">Ashwagandha</option>
              <option value="turmeric">Turmeric</option>
              <option value="brahmi">Brahmi</option>
              <option value="neem">Neem</option>
              <option value="tulsi">Tulsi</option>
              <option value="amla">Amla</option>
            </select>
            {formik.touched.species && formik.errors.species && (
              <p className="mt-1 text-sm text-red-600">{formik.errors.species}</p>
            )}
          </div>

          <div>
            <label htmlFor="harvestDate" className="block text-sm font-medium text-gray-700 mb-2">
              Harvest Date *
            </label>
            <input
              type="date"
              id="harvestDate"
              name="harvestDate"
              value={formik.values.harvestDate}
              onChange={formik.handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {formik.touched.harvestDate && formik.errors.harvestDate && (
              <p className="mt-1 text-sm text-red-600">{formik.errors.harvestDate}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
              Quantity *
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formik.values.quantity}
              onChange={formik.handleChange}
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <p className="mt-1 text-sm text-red-600">{formik.errors.quantity}</p>
            )}
          </div>
          <div>
            <label htmlFor="unit" className="block text-sm font-medium text-gray-700 mb-2">
              Unit
            </label>
            <select
              id="unit"
              name="unit"
              value={formik.values.unit}
              onChange={formik.handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="kg">kg</option>
              <option value="g">g</option>
              <option value="tons">tons</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              id="location"
              name="location"
              value={gps.lat && gps.lng ? `${gps.lat}, ${gps.lng}` : formik.values.location}
              onChange={formik.handleChange}
              placeholder="GPS coordinates or address"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Button
              type="button"
              onClick={getCurrentLocation}
              disabled={locationLoading}
              variant="outline"
              icon={MapPin}
            >
              {locationLoading ? 'Getting...' : 'GPS'}
            </Button>
          </div>
        </div>

        <div>
          <label htmlFor="collectionMethod" className="block text-sm font-medium text-gray-700 mb-2">
            Collection Method *
          </label>
          <select
            id="collectionMethod"
            name="collectionMethod"
            value={formik.values.collectionMethod}
            onChange={formik.handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Select method</option>
            <option value="manual">Manual harvesting</option>
            <option value="tools">Using tools</option>
            <option value="machinery">Machinery assisted</option>
          </select>
          {formik.touched.collectionMethod && formik.errors.collectionMethod && (
            <p className="mt-1 text-sm text-red-600">{formik.errors.collectionMethod}</p>
          )}
        </div>

        <div>
          <label htmlFor="weatherConditions" className="block text-sm font-medium text-gray-700 mb-2">
            Weather Conditions
          </label>
          <input
            type="text"
            id="weatherConditions"
            name="weatherConditions"
            value={formik.values.weatherConditions}
            onChange={formik.handleChange}
            placeholder="e.g., Sunny, 25°C, Low humidity"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label htmlFor="qualityNotes" className="block text-sm font-medium text-gray-700 mb-2">
            Quality Notes
          </label>
          <textarea
            id="qualityNotes"
            name="qualityNotes"
            rows={3}
            value={formik.values.qualityNotes}
            onChange={formik.handleChange}
            placeholder="Any observations about plant quality, color, size, etc."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-2">
            Photos
          </label>
          <input
            type="file"
            id="images"
            name="images"
            accept="image/*"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0] || null;
              formik.setFieldValue('images', file);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => formik.resetForm()}
          >
            Clear Form
          </Button>
          <Button
            type="submit"
            disabled={formik.isSubmitting}
            icon={Camera}
          >
            {formik.isSubmitting ? 'Recording...' : 'Record Harvest'}
          </Button>
        </div>
      </form>
    </Card>
  );
};