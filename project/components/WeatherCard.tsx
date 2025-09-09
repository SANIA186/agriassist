import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Thermometer, Droplets, Cloud, Sun } from 'lucide-react-native';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  season: string;
}

interface WeatherCardProps {
  data: WeatherData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Current Weather</Text>
      
      <View style={styles.weatherRow}>
        <View style={styles.weatherItem}>
          <Thermometer size={20} color="#ef4444" />
          <Text style={styles.weatherText}>{data.temperature}°C</Text>
        </View>
        
        <View style={styles.weatherItem}>
          <Droplets size={20} color="#3b82f6" />
          <Text style={styles.weatherText}>{data.humidity}%</Text>
        </View>
        
        <View style={styles.weatherItem}>
          <Cloud size={20} color="#6b7280" />
          <Text style={styles.weatherText}>{data.rainfall}mm</Text>
        </View>
      </View>
      
      <View style={styles.seasonContainer}>
        <Sun size={16} color="#f59e0b" />
        <Text style={styles.seasonText}>Season: {data.season}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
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
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  weatherRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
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
  seasonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  seasonText: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
  },
});