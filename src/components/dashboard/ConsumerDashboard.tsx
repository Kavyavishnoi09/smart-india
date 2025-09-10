import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { QRScanner } from '../qr/QRScanner';
import { 
  Scan, 
  Shield, 
  MapPin, 
  Calendar,
  Award,
  Leaf,
  FlaskConical,
  User
} from 'lucide-react';

export const ConsumerDashboard: React.FC = () => {
  const [scanResult, setScanResult] = useState<any>(null);
  const [showScanner, setShowScanner] = useState(false);

  const handleScan = (data: string) => {
    try {
      // Mock product data based on scan result
      const mockProduct = {
        id: data,
        productName: 'Organic Ashwagandha Powder',
        batchId: 'ASH-2025-001',
        farmer: {
          name: 'Rajesh Kumar',
          location: 'Maharashtra, India',
          certification: 'Organic Certified'
        },
        harvest: {
          date: '2025-01-05',
          location: '19.7515, 75.7139',
          method: 'Manual harvesting'
        },
        lab: {
          name: 'AyurLab Testing Center',
          testDate: '2025-01-07',
          results: 'Passed all quality tests',
          withanolides: '2.5%',
          purity: '98.5%'
        },
        certifications: ['Organic', 'Ayush Premium', 'Export Quality']
      };
      setScanResult(mockProduct);
    } catch (error) {
      setScanResult({ error: 'Invalid QR code' });
    }
  };

  const recentScans = [
    { id: 1, product: 'Turmeric Powder', date: '2025-01-10', verified: true },
    { id: 2, product: 'Brahmi Extract', date: '2025-01-08', verified: true },
    { id: 3, product: 'Neem Oil', date: '2025-01-05', verified: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Consumer Dashboard</h1>
        <p className="text-gray-600">Scan products to verify authenticity and trace their origin.</p>
      </div>

      {/* Scanner Section */}
      <Card>
        <div className="text-center">
          {!showScanner && !scanResult && (
            <>
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scan className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Verify Product Authenticity</h3>
              <p className="text-gray-600 mb-4">
                Scan the QR code on your Ayurvedic product to view its complete traceability chain
              </p>
              <button
                onClick={() => setShowScanner(true)}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
              >
                <Scan className="w-5 h-5 mr-2" />
                Start Scanning
              </button>
            </>
          )}

          {showScanner && !scanResult && (
            <div>
              <QRScanner onScan={handleScan} />
              <button
                onClick={() => setShowScanner(false)}
                className="mt-4 text-gray-600 hover:text-gray-800"
              >
                Cancel Scanning
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* Scan Result */}
      {scanResult && !scanResult.error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Product Information" className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Leaf className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-medium text-gray-900">{scanResult.productName}</h4>
                <p className="text-sm text-gray-600">Batch: {scanResult.batchId}</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-medium text-green-800">Verified Authentic</h4>
                <p className="text-sm text-green-600">All tests passed</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900">Certified</h4>
                <p className="text-sm text-gray-600">{scanResult.certifications.join(', ')}</p>
              </div>
            </div>
          </Card>

          <Card title="Farmer Details" subtitle="Source information">
            <div className="space-y-3">
              <div className="flex items-center">
                <User className="w-5 h-5 text-gray-400 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">{scanResult.farmer.name}</p>
                  <p className="text-sm text-gray-600">{scanResult.farmer.certification}</p>
                </div>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                <p className="text-sm text-gray-600">{scanResult.farmer.location}</p>
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                <p className="text-sm text-gray-600">Harvested: {scanResult.harvest.date}</p>
              </div>
            </div>
          </Card>

          <Card title="Lab Test Results" subtitle="Quality verification">
            <div className="space-y-3">
              <div className="flex items-center">
                <FlaskConical className="w-5 h-5 text-gray-400 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">{scanResult.lab.name}</p>
                  <p className="text-sm text-gray-600">Tested: {scanResult.lab.testDate}</p>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm font-medium text-green-800">{scanResult.lab.results}</p>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-green-700">Withanolides: {scanResult.lab.withanolides}</p>
                  <p className="text-sm text-green-700">Purity: {scanResult.lab.purity}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {scanResult && scanResult.error && (
        <Card>
          <div className="text-center text-red-600">
            <p>{scanResult.error}</p>
            <button
              onClick={() => {
                setScanResult(null);
                setShowScanner(true);
              }}
              className="mt-2 text-emerald-600 hover:text-emerald-800"
            >
              Try Again
            </button>
          </div>
        </Card>
      )}

      {/* Recent Scans */}
      <Card title="Recent Scans" subtitle="Your scanning history">
        <div className="space-y-3">
          {recentScans.map((scan) => (
            <div key={scan.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">{scan.product}</h4>
                <p className="text-sm text-gray-600">{scan.date}</p>
              </div>
              <div className="flex items-center">
                {scan.verified ? (
                  <div className="flex items-center text-green-600">
                    <Shield className="w-4 h-4 mr-1" />
                    <span className="text-sm">Verified</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <span className="text-sm">Unverified</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};