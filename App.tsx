import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import ReceiptCamera from './components/ReceiptCamera';
import ReceiptForm from './components/ReceiptForm';
import { registerLocationTask } from './services/locationService';

export default function App() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Use a mock staff ID for MVP demonstration
  const STAFF_ID = 'mock-staff-123';

  useEffect(() => {
    // Initialize background monitoring on app start
    registerLocationTask().catch(err => console.error('Failed to register location task:', err));
  }, []);

  const handleCapture = (uri: string) => {
    setCapturedImage(uri);
    setIsScanning(false);
    setShowForm(true);
  };

  const handleReset = () => {
    setCapturedImage(null);
    setIsScanning(false);
    setShowForm(false);
  };

  if (isScanning) {
    return <ReceiptCamera onCapture={handleCapture} />;
  }

  if (showForm && capturedImage) {
    return (
      <ReceiptForm 
        imageUri={capturedImage} 
        staffId={STAFF_ID}
        onSuccess={handleReset}
        onCancel={handleReset}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>MaidSafe Assistant</Text>
      
      {!capturedImage && (
        <TouchableOpacity 
          style={styles.scanButton} 
          onPress={() => setIsScanning(true)}
        >
          <Text style={styles.buttonText}>Scan New Receipt</Text>
        </TouchableOpacity>
      )}

      <View style={styles.statusCard}>
        <Text style={styles.statusText}>Safety Monitoring: ACTIVE</Text>
        <Text style={styles.subStatusText}>Interval: 15 mins</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#1a1a1a',
  },
  previewContainer: {
    alignItems: 'center',
    width: '100%',
  },
  receiptPreview: {
    width: 300,
    height: 400,
    borderRadius: 15,
    marginBottom: 20,
    backgroundColor: '#e1e1e1',
  },
  scanButton: {
    backgroundColor: '#28a745',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
  },
  retakeButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  statusCard: {
    marginTop: 60,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#28a745',
  },
  subStatusText: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 5,
  },
});
