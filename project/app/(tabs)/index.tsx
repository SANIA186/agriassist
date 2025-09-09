import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import {
  Mic,
  MapPin,
  Cloud,
  Droplets,
  Thermometer,
  Leaf,
  Star,
  TrendingUp,
  ArrowRight,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface CropRecommendation {
  name: string;
  yieldScore: number;
  profitScore: number;
  sustainabilityScore: number;
  reason: string;
  marketDemand: 'High' | 'Medium' | 'Low';
}

export default function HomeScreen() {
  const [location, setLocation] = useState('');
  const [soilType, setSoilType] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [weatherData, setWeatherData] = useState({
    temperature: 28,
    humidity: 65,
    rainfall: 120,
    season: 'Kharif',
  });

  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Black Cotton', 'Red Soil', 'Alluvial'];

  const mockRecommendations: CropRecommendation[] = [
    {
      name: 'Rice',
      yieldScore: 85,
      profitScore: 78,
      sustainabilityScore: 82,
      reason: 'High water availability and suitable clay soil make rice an excellent choice for this season.',
      marketDemand: 'High',
    },
    {
      name: 'Sugarcane',
      yieldScore: 92,
      profitScore: 88,
      sustainabilityScore: 75,
      reason: 'Good soil conditions and market demand make sugarcane highly profitable.',
      marketDemand: 'High',
    },
    {
      name: 'Cotton',
      yieldScore: 80,
      profitScore: 85,
      sustainabilityScore: 70,
      reason: 'Black cotton soil and moderate rainfall are perfect for cotton cultivation.',
      marketDemand: 'Medium',
    },
  ];

  const getRecommendations = () => {
    if (!location || !soilType) {
      Alert.alert('Missing Information', 'Please enter your location and select soil type.');
      return;
    }

    // Simulate API call delay
    setTimeout(() => {
      setRecommendations(mockRecommendations);
    }, 1000);
  };

  const handleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      Alert.alert('Voice Input', 'Voice input would be implemented with speech-to-text API');
      setTimeout(() => setIsListening(false), 3000);
    }
  };

  const ScoreBar = ({ score, color }: { score: number; color: string }) => (
    <View style={styles.scoreBarContainer}>
      <View style={[styles.scoreBar, { backgroundColor: '#e2e8f0' }]}>
        <View
          style={[
            styles.scoreBarFill,
            { width: `${score}%`, backgroundColor: color },
          ]}
        />
      </View>
      <Text style={styles.scoreText}>{score}%</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AgriAssist</Text>
        <Text style={styles.headerSubtitle}>Your Smart Farming Companion</Text>
      </View>

      {/* Weather Card */}
      <View style={styles.weatherCard}>
        <Text style={styles.cardTitle}>Current Weather</Text>
        <View style={styles.weatherRow}>
          <View style={styles.weatherItem}>
            <Thermometer size={20} color="#ef4444" />
            <Text style={styles.weatherText}>{weatherData.temperature}°C</Text>
          </View>
          <View style={styles.weatherItem}>
            <Droplets size={20} color="#3b82f6" />
            <Text style={styles.weatherText}>{weatherData.humidity}%</Text>
          </View>
          <View style={styles.weatherItem}>
            <Cloud size={20} color="#6b7280" />
            <Text style={styles.weatherText}>{weatherData.rainfall}mm</Text>
          </View>
        </View>
        <Text style={styles.seasonText}>Season: {weatherData.season}</Text>
      </View>

      {/* Input Section */}
      <View style={styles.inputSection}>
        <Text style={styles.sectionTitle}>Farm Information</Text>
        
        <View style={styles.inputContainer}>
          <MapPin size={20} color="#22c55e" style={styles.inputIcon} />
          <TextInput
            style={styles.textInput}
            placeholder="Enter your location"
            value={location}
            onChangeText={setLocation}
            placeholderTextColor="#94a3b8"
          />
        </View>

        <View style={styles.soilTypeContainer}>
          <Text style={styles.inputLabel}>Select Soil Type:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.soilTypeScroll}>
            {soilTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.soilTypeChip,
                  soilType === type && styles.soilTypeChipSelected,
                ]}
                onPress={() => setSoilType(type)}
              >
                <Text
                  style={[
                    styles.soilTypeText,
                    soilType === type && styles.soilTypeTextSelected,
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <TouchableOpacity style={styles.voiceButton} onPress={handleVoiceInput}>
          <Mic size={20} color={isListening ? "#ef4444" : "#22c55e"} />
          <Text style={[styles.voiceButtonText, isListening && styles.voiceButtonTextActive]}>
            {isListening ? 'Listening...' : 'Tap to speak'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.getRecommendationsButton} onPress={getRecommendations}>
          <Leaf size={20} color="#ffffff" />
          <Text style={styles.getRecommendationsText}>Get Crop Recommendations</Text>
          <ArrowRight size={20} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <View style={styles.recommendationsSection}>
          <Text style={styles.sectionTitle}>Recommended Crops</Text>
          {recommendations.map((crop, index) => (
            <View key={index} style={styles.cropCard}>
              <View style={styles.cropHeader}>
                <Text style={styles.cropName}>{crop.name}</Text>
                <View style={[
                  styles.demandBadge,
                  crop.marketDemand === 'High' ? styles.highDemand :
                  crop.marketDemand === 'Medium' ? styles.mediumDemand : styles.lowDemand
                ]}>
                  <Text style={styles.demandText}>{crop.marketDemand} Demand</Text>
                </View>
              </View>
              
              <Text style={styles.cropReason}>{crop.reason}</Text>
              
              <View style={styles.scoresContainer}>
                <View style={styles.scoreItem}>
                  <Text style={styles.scoreLabel}>Yield</Text>
                  <ScoreBar score={crop.yieldScore} color="#22c55e" />
                </View>
                <View style={styles.scoreItem}>
                  <Text style={styles.scoreLabel}>Profit</Text>
                  <ScoreBar score={crop.profitScore} color="#f59e0b" />
                </View>
                <View style={styles.scoreItem}>
                  <Text style={styles.scoreLabel}>Sustainability</Text>
                  <ScoreBar score={crop.sustainabilityScore} color="#3b82f6" />
                </View>
              </View>
              
              <TouchableOpacity style={styles.detailsButton}>
                <Star size={16} color="#22c55e" />
                <Text style={styles.detailsButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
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
  weatherCard: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  weatherRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  weatherItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weatherText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  seasonText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  inputSection: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
  },
  soilTypeContainer: {
    marginBottom: 16,
  },
  soilTypeScroll: {
    flexGrow: 0,
  },
  soilTypeChip: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  soilTypeChipSelected: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  soilTypeText: {
    fontSize: 14,
    color: '#64748b',
  },
  soilTypeTextSelected: {
    color: '#ffffff',
    fontWeight: '500',
  },
  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  voiceButtonText: {
    fontSize: 16,
    color: '#22c55e',
    fontWeight: '500',
  },
  voiceButtonTextActive: {
    color: '#ef4444',
  },
  getRecommendationsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22c55e',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  getRecommendationsText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
  recommendationsSection: {
    margin: 16,
  },
  cropCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  demandBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  highDemand: {
    backgroundColor: '#dcfce7',
  },
  mediumDemand: {
    backgroundColor: '#fef3c7',
  },
  lowDemand: {
    backgroundColor: '#fee2e2',
  },
  demandText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  cropReason: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  scoresContainer: {
    marginBottom: 16,
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    width: 80,
  },
  scoreBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 12,
  },
  scoreBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  scoreText: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 8,
    minWidth: 32,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    paddingVertical: 12,
    gap: 8,
  },
  detailsButtonText: {
    fontSize: 14,
    color: '#22c55e',
    fontWeight: '500',
  },
});