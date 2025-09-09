import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Camera, Upload, Shield, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, ArrowRight } from 'lucide-react-native';

interface DiseaseDetection {
  disease: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
}

export default function DiseaseScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<DiseaseDetection | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockDetectionResult: DiseaseDetection = {
    disease: 'Leaf Blight',
    confidence: 87.5,
    severity: 'Medium',
    description: 'Leaf blight is a common fungal disease that affects crop leaves, causing brown spots and wilting.',
    symptoms: [
      'Brown or dark spots on leaves',
      'Yellowing around the edges',
      'Wilting of affected leaves',
      'Reduced plant vigor'
    ],
    treatment: [
      'Remove and destroy infected leaves immediately',
      'Apply copper-based fungicide spray',
      'Ensure good air circulation around plants',
      'Avoid overhead watering'
    ],
    prevention: [
      'Plant disease-resistant varieties',
      'Maintain proper spacing between plants',
      'Water at soil level, not on leaves',
      'Regular crop rotation',
      'Clean farming tools between uses'
    ]
  };

  const handleImageCapture = () => {
    Alert.alert(
      'Capture Image',
      'Choose how to add an image:',
      [
        { text: 'Camera', onPress: () => captureFromCamera() },
        { text: 'Gallery', onPress: () => selectFromGallery() },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const captureFromCamera = () => {
    // Simulate camera capture
    setTimeout(() => {
      setSelectedImage('https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg');
      Alert.alert('Success', 'Image captured successfully! Tap "Analyze" to detect diseases.');
    }, 1000);
  };

  const selectFromGallery = () => {
    // Simulate gallery selection
    setTimeout(() => {
      setSelectedImage('https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg');
      Alert.alert('Success', 'Image selected successfully! Tap "Analyze" to detect diseases.');
    }, 500);
  };

  const analyzeImage = () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please capture or select an image first.');
      return;
    }

    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setDetectionResult(mockDetectionResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low': return '#22c55e';
      case 'Medium': return '#f59e0b';
      case 'High': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Low': return <CheckCircle size={20} color="#22c55e" />;
      case 'Medium': return <AlertTriangle size={20} color="#f59e0b" />;
      case 'High': return <Shield size={20} color="#ef4444" />;
      default: return null;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Disease Detection</Text>
        <Text style={styles.headerSubtitle}>AI-powered crop disease identification</Text>
      </View>

      {/* Image Capture Section */}
      <View style={styles.captureSection}>
        <Text style={styles.sectionTitle}>Upload Crop Image</Text>
        
        {selectedImage ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: selectedImage }} style={styles.capturedImage} />
            <TouchableOpacity style={styles.retakeButton} onPress={handleImageCapture}>
              <Camera size={16} color="#22c55e" />
              <Text style={styles.retakeButtonText}>Retake Photo</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.captureButton} onPress={handleImageCapture}>
            <Camera size={48} color="#22c55e" />
            <Text style={styles.captureButtonText}>Capture Crop Image</Text>
            <Text style={styles.captureButtonSubtext}>Take a clear photo of affected leaves or crops</Text>
          </TouchableOpacity>
        )}

        <View style={styles.uploadOptions}>
          <TouchableOpacity style={styles.uploadOption} onPress={selectFromGallery}>
            <Upload size={24} color="#6b7280" />
            <Text style={styles.uploadOptionText}>Upload from Gallery</Text>
          </TouchableOpacity>
        </View>

        {selectedImage && (
          <TouchableOpacity
            style={[styles.analyzeButton, isAnalyzing && styles.analyzingButton]}
            onPress={analyzeImage}
            disabled={isAnalyzing}
          >
            <Shield size={20} color="#ffffff" />
            <Text style={styles.analyzeButtonText}>
              {isAnalyzing ? 'Analyzing...' : 'Analyze for Diseases'}
            </Text>
            <ArrowRight size={20} color="#ffffff" />
          </TouchableOpacity>
        )}
      </View>

      {/* Analysis Result */}
      {detectionResult && (
        <View style={styles.resultSection}>
          <Text style={styles.sectionTitle}>Detection Result</Text>
          
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Text style={styles.diseaseName}>{detectionResult.disease}</Text>
              <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(detectionResult.severity) + '20' }]}>
                {getSeverityIcon(detectionResult.severity)}
                <Text style={[styles.severityText, { color: getSeverityColor(detectionResult.severity) }]}>
                  {detectionResult.severity} Risk
                </Text>
              </View>
            </View>

            <View style={styles.confidenceContainer}>
              <Text style={styles.confidenceLabel}>Confidence: </Text>
              <Text style={styles.confidenceValue}>{detectionResult.confidence}%</Text>
            </View>

            <Text style={styles.diseaseDescription}>{detectionResult.description}</Text>

            {/* Symptoms */}
            <View style={styles.infoSection}>
              <Text style={styles.infoTitle}>Symptoms</Text>
              {detectionResult.symptoms.map((symptom, index) => (
                <View key={index} style={styles.listItem}>
                  <View style={styles.bulletPoint} />
                  <Text style={styles.listItemText}>{symptom}</Text>
                </View>
              ))}
            </View>

            {/* Treatment */}
            <View style={styles.infoSection}>
              <Text style={styles.infoTitle}>Treatment</Text>
              {detectionResult.treatment.map((treatment, index) => (
                <View key={index} style={styles.listItem}>
                  <CheckCircle size={16} color="#22c55e" />
                  <Text style={styles.listItemText}>{treatment}</Text>
                </View>
              ))}
            </View>

            {/* Prevention */}
            <View style={styles.infoSection}>
              <Text style={styles.infoTitle}>Prevention</Text>
              {detectionResult.prevention.map((prevention, index) => (
                <View key={index} style={styles.listItem}>
                  <Shield size={16} color="#3b82f6" />
                  <Text style={styles.listItemText}>{prevention}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* Tips Section */}
      <View style={styles.tipsSection}>
        <Text style={styles.sectionTitle}>Tips for Better Detection</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>📸 Photo Guidelines</Text>
          <Text style={styles.tipText}>• Take clear, well-lit photos</Text>
          <Text style={styles.tipText}>• Focus on affected areas</Text>
          <Text style={styles.tipText}>• Capture both top and bottom of leaves</Text>
          <Text style={styles.tipText}>• Avoid blurry or distant shots</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#22c55e',
    padding: 24,
    paddingTop: 60,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#dcfce7',
    textAlign: 'center',
    marginTop: 4,
  },
  captureSection: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  capturedImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 12,
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8,
  },
  retakeButtonText: {
    fontSize: 14,
    color: '#22c55e',
    fontWeight: '500',
  },
  captureButton: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    marginBottom: 16,
  },
  captureButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#22c55e',
    marginTop: 16,
  },
  captureButtonSubtext: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 8,
  },
  uploadOptions: {
    marginBottom: 16,
  },
  uploadOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  uploadOptionText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  analyzeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22c55e',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  analyzingButton: {
    backgroundColor: '#94a3b8',
  },
  analyzeButtonText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
  resultSection: {
    margin: 16,
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  diseaseName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  severityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  severityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  confidenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  confidenceLabel: {
    fontSize: 16,
    color: '#6b7280',
  },
  confidenceValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#22c55e',
  },
  diseaseDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 20,
  },
  infoSection: {
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6b7280',
    marginTop: 6,
  },
  listItemText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },
  tipsSection: {
    margin: 16,
    marginBottom: 32,
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
    lineHeight: 20,
  },
});