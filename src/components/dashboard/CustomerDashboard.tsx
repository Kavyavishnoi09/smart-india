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
  User,
  Package,
  Truck
} from 'lucide-react';

export const CustomerDashboard: React.FC = () => {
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
        processing: {
          company: 'AyurProcess Ltd.',
          date: '2025-01-06',
          method: 'Traditional drying',
          certificates: ['GMP Certified', 'ISO 22000']
        },
        lab: {
          name: 'AyurLab Testing Center',
          testDate: '2025-01-07',
          results: 'Passed all quality tests',
          withanolides: '2.5%',
          purity: '98.5%',
          heavyMetals: 'Within limits',
          microbiology: 'Safe'
        },
        distribution: {
          company: 'HerbDistribute Co.',
          dispatchDate: '2025-01-08',
          deliveryDate: '2025-01-10',
          trackingId: 'TRACK-001'
        },
        certifications: ['Organic', 'Ayush Premium', 'Export Quality'],
        blockchain: {
          transactionHash: '0x1234...abcd',
          blockNumber: '12345678',
          verified: true
        }
      };
      setScanResult(mockProduct);
    } catch (error) {
      setScanResult({ error: 'Invalid QR code' });
    }
  };

  const recentScans = [
    { id: 1, product: 'Turmeric Powder', batchId: 'TUR-2025-002', date: '2025-01-10', verified: true },
    { id: 2, product: 'Brahmi Extract', batchId: 'BRA-2025-003', date: '2025-01-08', verified: true },
    { id: 3, product: 'Neem Oil', batchId: 'NEE-2025-001', date: '2025-01-05', verified: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Customer Dashboard</h1>
        <p className="text-gray-600">Scan products to verify authenticity and trace their complete journey.</p>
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
                Scan the QR code on your Ayurvedic product to view its complete traceability chain from farm to shelf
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

      {/* Detailed Scan Result */}
      {scanResult && !scanResult.error && (
        <div className="space-y-6">
          {/* Product Overview */}
          <Card title="Product Information" className="border-2 border-green-200">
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
                <h4 className="font-medium text-green-800">Blockchain Verified</h4>
                <p className="text-sm text-green-600">100% Authentic</p>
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

          {/* Traceability Chain */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Farmer Details */}
            <Card title="Farm Source" subtitle="Origin information">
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
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
                  <p className="text-sm text-green-800">
                    <strong>Method:</strong> {scanResult.harvest.method}
                  </p>
                  <p className="text-sm text-green-700 mt-1">
                    <strong>GPS:</strong> {scanResult.harvest.location}
                  </p>
                </div>
              </div>
            </Card>

            {/* Processing Details */}
            <Card title="Processing" subtitle="Manufacturing information">
              <div className="space-y-3">
                <div className="flex items-center">
                  <Package className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{scanResult.processing.company}</p>
                    <p className="text-sm text-gray-600">Processed: {scanResult.processing.date}</p>
                  </div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <p className="text-sm text-orange-800">
                    <strong>Method:</strong> {scanResult.processing.method}
                  </p>
                  <p className="text-sm text-orange-700 mt-1">
                    <strong>Certificates:</strong> {scanResult.processing.certificates.join(', ')}
                  </p>
                </div>
              </div>
            </Card>

            {/* Lab Test Results */}
            <Card title="Lab Test Results" subtitle="Quality verification">
              <div className="space-y-3">
                <div className="flex items-center">
                  <FlaskConical className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{scanResult.lab.name}</p>
                    <p className="text-sm text-gray-600">Tested: {scanResult.lab.testDate}</p>
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm font-medium text-blue-800 mb-2">{scanResult.lab.results}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-blue-700">
                    <p><strong>Withanolides:</strong> {scanResult.lab.withanolides}</p>
                    <p><strong>Purity:</strong> {scanResult.lab.purity}</p>
                    <p><strong>Heavy Metals:</strong> {scanResult.lab.heavyMetals}</p>
                    <p><strong>Microbiology:</strong> {scanResult.lab.microbiology}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Distribution Details */}
            <Card title="Distribution" subtitle="Shipping and delivery">
              <div className="space-y-3">
                <div className="flex items-center">
                  <Truck className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{scanResult.distribution.company}</p>
                    <p className="text-sm text-gray-600">Tracking: {scanResult.distribution.trackingId}</p>
                  </div>
                </div>
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
                  <p className="text-sm text-indigo-800">
                    <strong>Dispatched:</strong> {scanResult.distribution.dispatchDate}
                  </p>
                  <p className="text-sm text-indigo-700 mt-1">
                    <strong>Delivered:</strong> {scanResult.distribution.deliveryDate}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Blockchain Verification */}
          <Card title="Blockchain Verification" subtitle="Immutable record proof">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Shield className="w-6 h-6 text-green-600 mr-2" />
                <span className="font-medium text-green-800">Blockchain Verified</span>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Transaction Hash:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{scanResult.blockchain.transactionHash}</code></p>
                <p><strong>Block Number:</strong> {scanResult.blockchain.blockNumber}</p>
                <p className="text-green-600"><strong>Status:</strong> Verified and Immutable</p>
              </div>
            </div>
          </Card>

          <div className="text-center">
            <button
              onClick={() => {
                setScanResult(null);
                setShowScanner(false);
              }}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700"
            >
              <Scan className="w-5 h-5 mr-2" />
              Scan Another Product
            </button>
          </div>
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
      {!scanResult && (
        <Card title="Recent Scans" subtitle="Your scanning history">
          <div className="space-y-3">
            {recentScans.map((scan) => (
              <div key={scan.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{scan.product}</h4>
                  <p className="text-sm text-gray-600">{scan.batchId} • {scan.date}</p>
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
      )}
    </div>
  );
};