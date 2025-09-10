import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { FileUpload } from '../ui/FileUpload';
import { 
  Package, 
  Upload, 
  Calendar, 
  Thermometer,
  Clock,
  CheckCircle
} from 'lucide-react';

export const ProcessingForm: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const availableBatches = [
    { id: 'ASH-2025-001', species: 'Ashwagandha', farmer: 'Rajesh Kumar', stage: 'Harvested' },
    { id: 'TUR-2025-002', species: 'Turmeric', farmer: 'Priya Sharma', stage: 'Harvested' },
    { id: 'BRA-2025-003', species: 'Brahmi', farmer: 'Suresh Patel', stage: 'Processing' },
  ];

  const validationSchema = Yup.object({
    batchId: Yup.string().required('Batch ID is required'),
    processingStage: Yup.string().required('Processing stage is required'),
    processingMethod: Yup.string().required('Processing method is required'),
    temperature: Yup.number().min(0, 'Temperature must be positive'),
    humidity: Yup.number().min(0).max(100, 'Humidity must be between 0-100'),
    duration: Yup.number().min(0, 'Duration must be positive'),
    qualityNotes: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      batchId: '',
      processingStage: '',
      processingMethod: '',
      temperature: '',
      humidity: '',
      duration: '',
      qualityNotes: '',
      processingDate: new Date().toISOString().split('T')[0],
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        // In a real app, this would be an API call
        const submitData = {
          ...values,
          documents: uploadedFiles,
          timestamp: new Date().toISOString(),
        };
        
        console.log('Processing data submitted:', submitData);
        alert('Processing information updated successfully!');
        resetForm();
        setUploadedFiles([]);
      } catch (error) {
        alert('Failed to update processing information');
      }
    },
  });

  const handleFileUpload = (files: File[]) => {
    setUploadedFiles(prev => [...prev, ...files]);
  };

  return (
    <div className="space-y-6">
      <Card title="Update Processing Information" subtitle="Record processing details and upload documentation">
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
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
              <label htmlFor="processingDate" className="block text-sm font-medium text-gray-700 mb-2">
                Processing Date *
              </label>
              <input
                type="date"
                id="processingDate"
                name="processingDate"
                value={formik.values.processingDate}
                onChange={formik.handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="processingStage" className="block text-sm font-medium text-gray-700 mb-2">
                Processing Stage *
              </label>
              <select
                id="processingStage"
                name="processingStage"
                value={formik.values.processingStage}
                onChange={formik.handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select stage</option>
                <option value="cleaning">Cleaning</option>
                <option value="drying">Drying</option>
                <option value="grinding">Grinding</option>
                <option value="sieving">Sieving</option>
                <option value="packaging">Packaging</option>
                <option value="quality-check">Quality Check</option>
              </select>
              {formik.touched.processingStage && formik.errors.processingStage && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.processingStage}</p>
              )}
            </div>

            <div>
              <label htmlFor="processingMethod" className="block text-sm font-medium text-gray-700 mb-2">
                Processing Method *
              </label>
              <select
                id="processingMethod"
                name="processingMethod"
                value={formik.values.processingMethod}
                onChange={formik.handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select method</option>
                <option value="traditional">Traditional</option>
                <option value="mechanical">Mechanical</option>
                <option value="freeze-drying">Freeze Drying</option>
                <option value="spray-drying">Spray Drying</option>
                <option value="steam-distillation">Steam Distillation</option>
              </select>
              {formik.touched.processingMethod && formik.errors.processingMethod && (
                <p className="mt-1 text-sm text-red-600">{formik.errors.processingMethod}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="temperature" className="block text-sm font-medium text-gray-700 mb-2">
                Temperature (°C)
              </label>
              <div className="relative">
                <Thermometer className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="number"
                  id="temperature"
                  name="temperature"
                  value={formik.values.temperature}
                  onChange={formik.handleChange}
                  step="0.1"
                  min="0"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="25.0"
                />
              </div>
            </div>

            <div>
              <label htmlFor="humidity" className="block text-sm font-medium text-gray-700 mb-2">
                Humidity (%)
              </label>
              <input
                type="number"
                id="humidity"
                name="humidity"
                value={formik.values.humidity}
                onChange={formik.handleChange}
                step="0.1"
                min="0"
                max="100"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="60.0"
              />
            </div>

            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                Duration (hours)
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formik.values.duration}
                  onChange={formik.handleChange}
                  step="0.5"
                  min="0"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="24.0"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="qualityNotes" className="block text-sm font-medium text-gray-700 mb-2">
              Quality Notes
            </label>
            <textarea
              id="qualityNotes"
              name="qualityNotes"
              rows={4}
              value={formik.values.qualityNotes}
              onChange={formik.handleChange}
              placeholder="Any observations about processing quality, color changes, texture, etc."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Processing Documents
            </label>
            <FileUpload
              onFileUpload={handleFileUpload}
              acceptedTypes={['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx']}
              maxSize={10}
              multiple={true}
            />
            {uploadedFiles.length > 0 && (
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">Uploaded files:</p>
                <ul className="space-y-1">
                  {uploadedFiles.map((file, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {file.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                formik.resetForm();
                setUploadedFiles([]);
              }}
            >
              Clear Form
            </Button>
            <Button
              type="submit"
              disabled={formik.isSubmitting}
              icon={Package}
            >
              {formik.isSubmitting ? 'Updating...' : 'Update Processing Info'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Selected Batch Info */}
      {selectedBatch && (
        <Card title="Batch Information" subtitle="Current batch details">
          {(() => {
            const batch = availableBatches.find(b => b.id === selectedBatch);
            return batch ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Batch ID</p>
                  <p className="text-lg font-semibold text-gray-900">{batch.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Species</p>
                  <p className="text-lg font-semibold text-gray-900">{batch.species}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Current Stage</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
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