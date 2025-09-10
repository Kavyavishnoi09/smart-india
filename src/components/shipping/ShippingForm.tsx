import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { 
  Truck, 
  MapPin, 
  Calendar, 
  Package,
  Navigation,
  Phone,
  User
} from 'lucide-react';

export const ShippingForm: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState('');

  const availableBatches = [
    { id: 'ASH-2025-001', species: 'Ashwagandha', stage: 'Packaged', quantity: '25 kg' },
    { id: 'TUR-2025-002', species: 'Turmeric', stage: 'Packaged', quantity: '40 kg' },
    { id: 'BRA-2025-003', species: 'Brahmi', stage: 'Tested', quantity: '15 kg' },
  ];

  const validationSchema = Yup.object({
    batchId: Yup.string().required('Batch ID is required'),
    carrierName: Yup.string().required('Carrier name is required'),
    trackingNumber: Yup.string().required('Tracking number is required'),
    destinationAddress: Yup.string().required('Destination address is required'),
    destinationCity: Yup.string().required('Destination city is required'),
    destinationState: Yup.string().required('Destination state is required'),
    destinationPincode: Yup.string().required('Pincode is required'),
    recipientName: Yup.string().required('Recipient name is required'),
    recipientPhone: Yup.string().required('Recipient phone is required'),
    estimatedDelivery: Yup.date().required('Estimated delivery date is required'),
    shippingNotes: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      batchId: '',
      carrierName: '',
      trackingNumber: '',
      destinationAddress: '',
      destinationCity: '',
      destinationState: '',
      destinationPincode: '',
      recipientName: '',
      recipientPhone: '',
      dispatchDate: new Date().toISOString().split('T')[0],
      estimatedDelivery: '',
      shippingNotes: '',
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        // In a real app, this would be an API call
        const submitData = {
          ...values,
          timestamp: new Date().toISOString(),
          status: 'Dispatched',
        };
        
        console.log('Shipping data submitted:', submitData);
        alert('Shipping information recorded successfully!');
        resetForm();
      } catch (error) {
        alert('Failed to record shipping information');
      }
    },
  });

  return (
    <div className="space-y-6">
      <Card title="Create New Shipment" subtitle="Record shipping details and tracking information">
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="batchId" className="block text-sm font-medium text-gray-700 mb-2">
                Select Batch *
              </label>
              <select
                id="batchId"
                name="batchId"
                value={formik.values.batchId}
                onChange={(e) => {
                  formik.handleChange(e);
                  setSelectedBatch(e.target.value);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select a batch</option>
                {availableBatches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.id} - {batch.species} ({batch.stage})
                  </option>
                ))}
              </select>
              {formik.touched.batchId && formik.errors.batchId && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.batchId}</p>
              )}
            </div>

            <div>
              <label htmlFor="dispatchDate" className="block text-sm font-medium text-gray-700 mb-2">
                Dispatch Date *
              </label>
              <input
                type="date"
                id="dispatchDate"
                name="dispatchDate"
                value={formik.values.dispatchDate}
                onChange={formik.handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="carrierName" className="block text-sm font-medium text-gray-700 mb-2">
                Carrier/Logistics Partner *
              </label>
              <select
                id="carrierName"
                name="carrierName"
                value={formik.values.carrierName}
                onChange={formik.handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select carrier</option>
                <option value="BlueDart">BlueDart</option>
                <option value="DTDC">DTDC</option>
                <option value="FedEx">FedEx</option>
                <option value="Delhivery">Delhivery</option>
                <option value="Ecom Express">Ecom Express</option>
                <option value="India Post">India Post</option>
              </select>
              {formik.touched.carrierName && formik.errors.carrierName && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.carrierName}</p>
              )}
            </div>

            <div>
              <label htmlFor="trackingNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Tracking Number *
              </label>
              <div className="relative">
                <Navigation className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  id="trackingNumber"
                  name="trackingNumber"
                  value={formik.values.trackingNumber}
                  onChange={formik.handleChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter tracking number"
                />
              </div>
              {formik.touched.trackingNumber && formik.errors.trackingNumber && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.trackingNumber}</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Destination Details</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="recipientName" className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      id="recipientName"
                      name="recipientName"
                      value={formik.values.recipientName}
                      onChange={formik.handleChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Recipient full name"
                    />
                  </div>
                  {formik.touched.recipientName && formik.errors.recipientName && (
                    <p className="mt-1 text-sm text-red-600">{formik.errors.recipientName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="recipientPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Phone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="tel"
                      id="recipientPhone"
                      name="recipientPhone"
                      value={formik.values.recipientPhone}
                      onChange={formik.handleChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="+91 9876543210"
                    />
                  </div>
                  {formik.touched.recipientPhone && formik.errors.recipientPhone && (
                    <p className="mt-1 text-sm text-red-600">{formik.errors.recipientPhone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="destinationAddress" className="block text-sm font-medium text-gray-700 mb-2">
                  Destination Address *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                  <textarea
                    id="destinationAddress"
                    name="destinationAddress"
                    rows={3}
                    value={formik.values.destinationAddress}
                    onChange={formik.handleChange}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Complete delivery address"
                  />
                </div>
                {formik.touched.destinationAddress && formik.errors.destinationAddress && (
                  <p className="mt-1 text-sm text-red-600">{formik.errors.destinationAddress}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="destinationCity" className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    id="destinationCity"
                    name="destinationCity"
                    value={formik.values.destinationCity}
                    onChange={formik.handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="City name"
                  />
                  {formik.touched.destinationCity && formik.errors.destinationCity && (
                    <p className="mt-1 text-sm text-red-600">{formik.errors.destinationCity}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="destinationState" className="block text-sm font-medium text-gray-700 mb-2">
                    State *
                  </label>
                  <select
                    id="destinationState"
                    name="destinationState"
                    value={formik.values.destinationState}
                    onChange={formik.handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select state</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Rajasthan">Rajasthan</option>
                  </select>
                  {formik.touched.destinationState && formik.errors.destinationState && (
                    <p className="mt-1 text-sm text-red-600">{formik.errors.destinationState}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="destinationPincode" className="block text-sm font-medium text-gray-700 mb-2">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    id="destinationPincode"
                    name="destinationPincode"
                    value={formik.values.destinationPincode}
                    onChange={formik.handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="400001"
                  />
                  {formik.touched.destinationPincode && formik.errors.destinationPincode && (
                    <p className="mt-1 text-sm text-red-600">{formik.errors.destinationPincode}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="estimatedDelivery" className="block text-sm font-medium text-gray-700 mb-2">
              Estimated Delivery Date *
            </label>
            <input
              type="date"
              id="estimatedDelivery"
              name="estimatedDelivery"
              value={formik.values.estimatedDelivery}
              onChange={formik.handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {formik.touched.estimatedDelivery && formik.errors.estimatedDelivery && (
              <p className="mt-1 text-sm text-red-600">{formik.errors.estimatedDelivery}</p>
            )}
          </div>

          <div>
            <label htmlFor="shippingNotes" className="block text-sm font-medium text-gray-700 mb-2">
              Shipping Notes
            </label>
            <textarea
              id="shippingNotes"
              name="shippingNotes"
              rows={3}
              value={formik.values.shippingNotes}
              onChange={formik.handleChange}
              placeholder="Any special handling instructions or notes"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              icon={Truck}
            >
              {formik.isSubmitting ? 'Creating...' : 'Create Shipment'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Selected Batch Info */}
      {selectedBatch && (
        <Card title="Batch Information" subtitle="Selected batch details">
          {(() => {
            const batch = availableBatches.find(b => b.id === selectedBatch);
            return batch ? (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Batch ID</p>
                  <p className="text-lg font-semibold text-gray-900">{batch.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Species</p>
                  <p className="text-lg font-semibold text-gray-900">{batch.species}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Quantity</p>
                  <p className="text-lg font-semibold text-gray-900">{batch.quantity}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Current Stage</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {batch.stage}
                  </span>
                </div>
              </div>
            ) : null;
          })()}
        </Card>
      )}
    </div>
  );
};