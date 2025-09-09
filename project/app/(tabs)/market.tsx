import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Search, TrendingUp, TrendingDown, MapPin, Calendar } from 'lucide-react-native';

interface MarketPrice {
  crop: string;
  price: number;
  unit: string;
  change: number;
  market: string;
  date: string;
  demand: 'High' | 'Medium' | 'Low';
}

export default function MarketScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [marketData, setMarketData] = useState<MarketPrice[]>([]);

  const categories = ['All', 'Cereals', 'Vegetables', 'Fruits', 'Cash Crops'];

  const mockMarketData: MarketPrice[] = [
    {
      crop: 'Rice',
      price: 2850,
      unit: 'per quintal',
      change: 5.2,
      market: 'Local Mandi',
      date: '2025-01-16',
      demand: 'High',
    },
    {
      crop: 'Wheat',
      price: 2150,
      unit: 'per quintal',
      change: -2.1,
      market: 'Regional Market',
      date: '2025-01-16',
      demand: 'Medium',
    },
    {
      crop: 'Tomato',
      price: 45,
      unit: 'per kg',
      change: 12.5,
      market: 'City Market',
      date: '2025-01-16',
      demand: 'High',
    },
    {
      crop: 'Onion',
      price: 38,
      unit: 'per kg',
      change: -8.3,
      market: 'Wholesale Market',
      date: '2025-01-16',
      demand: 'Medium',
    },
    {
      crop: 'Cotton',
      price: 6200,
      unit: 'per quintal',
      change: 3.8,
      market: 'Cotton Exchange',
      date: '2025-01-16',
      demand: 'High',
    },
    {
      crop: 'Sugarcane',
      price: 350,
      unit: 'per quintal',
      change: 1.5,
      market: 'Sugar Mill',
      date: '2025-01-16',
      demand: 'Medium',
    },
    {
      crop: 'Potato',
      price: 25,
      unit: 'per kg',
      change: -5.2,
      market: 'Local Market',
      date: '2025-01-16',
      demand: 'Low',
    },
    {
      crop: 'Maize',
      price: 2050,
      unit: 'per quintal',
      change: 7.8,
      market: 'Regional Mandi',
      date: '2025-01-16',
      demand: 'High',
    },
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMarketData(mockMarketData);
    }, 500);
  }, []);

  const filteredData = marketData.filter((item) => {
    const matchesSearch = item.crop.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || getCropCategory(item.crop) === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCropCategory = (crop: string): string => {
    const categories = {
      'Rice': 'Cereals',
      'Wheat': 'Cereals',
      'Maize': 'Cereals',
      'Tomato': 'Vegetables',
      'Onion': 'Vegetables',
      'Potato': 'Vegetables',
      'Cotton': 'Cash Crops',
      'Sugarcane': 'Cash Crops',
    };
    return categories[crop as keyof typeof categories] || 'Other';
  };

  const getPriceColor = (change: number) => {
    if (change > 0) return '#22c55e';
    if (change < 0) return '#ef4444';
    return '#6b7280';
  };

  const handlePriceAlert = (crop: string) => {
    Alert.alert(
      'Price Alert',
      `Set price alert for ${crop}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Set Alert', onPress: () => console.log(`Alert set for ${crop}`) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Market Prices</Text>
        <Text style={styles.headerSubtitle}>Live market data from local mandis</Text>
      </View>

      {/* Search and Filter */}
      <View style={styles.filterSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#64748b" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search crops..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#94a3b8"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipSelected,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextSelected,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Market Data */}
      <ScrollView style={styles.marketList} showsVerticalScrollIndicator={false}>
        <View style={styles.marketHeader}>
          <View style={styles.marketInfo}>
            <MapPin size={16} color="#22c55e" />
            <Text style={styles.marketLocation}>Local Markets - Today</Text>
          </View>
          <View style={styles.lastUpdated}>
            <Calendar size={16} color="#6b7280" />
            <Text style={styles.lastUpdatedText}>Updated 2 hrs ago</Text>
          </View>
        </View>

        {filteredData.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.priceCard}
            onPress={() => handlePriceAlert(item.crop)}
          >
            <View style={styles.priceCardHeader}>
              <View>
                <Text style={styles.cropName}>{item.crop}</Text>
                <Text style={styles.marketName}>{item.market}</Text>
              </View>
              <View style={[
                styles.demandBadge,
                item.demand === 'High' ? styles.highDemand :
                item.demand === 'Medium' ? styles.mediumDemand : styles.lowDemand
              ]}>
                <Text style={styles.demandText}>{item.demand}</Text>
              </View>
            </View>

            <View style={styles.priceInfo}>
              <View>
                <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
                <Text style={styles.unit}>{item.unit}</Text>
              </View>
              <View style={styles.changeContainer}>
                {item.change > 0 ? (
                  <TrendingUp size={20} color="#22c55e" />
                ) : item.change < 0 ? (
                  <TrendingDown size={20} color="#ef4444" />
                ) : (
                  <View style={styles.noChangeIcon} />
                )}
                <Text style={[styles.changeText, { color: getPriceColor(item.change) }]}>
                  {item.change > 0 ? '+' : ''}{item.change.toFixed(1)}%
                </Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.dateText}>Last updated: {new Date(item.date).toLocaleDateString()}</Text>
              <TouchableOpacity style={styles.alertButton} onPress={() => handlePriceAlert(item.crop)}>
                <Text style={styles.alertButtonText}>Set Alert</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        {filteredData.length === 0 && (
          <View style={styles.noResults}>
            <Text style={styles.noResultsText}>No crops found matching your search</Text>
          </View>
        )}
      </ScrollView>
    </View>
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
  filterSection: {
    padding: 16,
  },
  searchContainer: {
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
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
  },
  categoryScroll: {
    flexGrow: 0,
  },
  categoryChip: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  categoryChipSelected: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  categoryText: {
    fontSize: 14,
    color: '#64748b',
  },
  categoryTextSelected: {
    color: '#ffffff',
    fontWeight: '500',
  },
  marketList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  marketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  marketInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  marketLocation: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  lastUpdatedText: {
    fontSize: 12,
    color: '#6b7280',
  },
  priceCard: {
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
  priceCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cropName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  marketName: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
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
  priceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  unit: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  noChangeIcon: {
    width: 20,
    height: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: '#6b7280',
  },
  alertButton: {
    backgroundColor: '#f0fdf4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  alertButtonText: {
    fontSize: 12,
    color: '#22c55e',
    fontWeight: '500',
  },
  noResults: {
    padding: 40,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});