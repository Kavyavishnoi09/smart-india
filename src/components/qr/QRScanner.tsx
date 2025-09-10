import React, { useState, useEffect, useRef } from 'react';
import { Scan, Camera, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Html5QrcodeScanner, Html5QrcodeScannerConfig } from 'html5-qrcode';

interface QRScannerProps {
  onScan: (data: string) => void;
  onError?: (error: string) => void;
}

export const QRScanner: React.FC<QRScannerProps> = ({ onScan, onError }) => {
  const [data, setData] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  const handleScanSuccess = (decodedText: string, decodedResult: any) => {
    setData(decodedText);
    onScan(decodedText);
    stopScanning();
  };

  const handleScanError = (error: any) => {
    if (onError) {
      onError(error.toString());
    }
    console.error('Scan Error:', error);
  };

  const startScanning = () => {
    setData('');
    setIsScanning(true);

    const config: Html5QrcodeScannerConfig = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      disableFlip: false,
      supportedScanTypes: [],
    };

    scannerRef.current = new Html5QrcodeScanner(
      'reader',
      config,
      /* verbose= */ false
    );

    scannerRef.current.render(handleScanSuccess, handleScanError);
  };

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.clear().catch(err => {
        console.error("Failed to clear scanner", err);
      });
    }
    setIsScanning(false);
  };

  const toggleCamera = () => {
    setFacingMode(prev => (prev === 'user' ? 'environment' : 'user'));
    // Note: html5-qrcode doesn't allow toggling dynamically once scanner is running
    stopScanning();
    startScanning();
  };

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(err => {
          console.error("Failed to clear on unmount", err);
        });
      }
    };
  }, []);

  return (
    <Card title="QR Code Scanner" subtitle="Scan product QR codes to view traceability information">
      <div className="space-y-6">
        {!isScanning && (
          <div className="text-center">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scan className="w-12 h-12 text-emerald-600" />
            </div>
            <p className="text-gray-600 mb-4">
              Position the QR code within the camera frame to scan
            </p>
            <Button onClick={startScanning} icon={Camera}>
              Start Scanning
            </Button>
          </div>
        )}

        {isScanning && (
          <div className="space-y-4">
            <div className="relative">
              <div id="reader" style={{ width: "100%", minHeight: "300px" }}></div>

              {/* Scanning overlay */}
              <div className="absolute inset-0 border-2 border-emerald-400 rounded-lg pointer-events-none">
                <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-emerald-400"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-emerald-400"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-emerald-400"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-emerald-400"></div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <Button onClick={toggleCamera} variant="outline" icon={RotateCcw}>
                Flip Camera
              </Button>
              <Button onClick={stopScanning} variant="secondary">
                Stop Scanning
              </Button>
            </div>
          </div>
        )}

        {data && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <h4 className="font-medium text-emerald-800 mb-2">Scan Result:</h4>
            <p className="text-sm text-emerald-700 break-all">{data}</p>
          </div>
        )}
      </div>
    </Card>
  );
};
