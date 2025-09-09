import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  BookOpen,
  Leaf,
  Droplets,
  Sun,
  Shield,
  TrendingUp,
  ArrowRight,
  Play,
  Clock,
} from 'lucide-react-native';

interface EducationTopic {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  icon: any;
}

export default function EducationScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Crop Management', 'Soil Health', 'Pest Control', 'Market Tips', 'Sustainability'];

  const educationTopics: EducationTopic[] = [
    {
      id: '1',
      title: 'Organic Farming Basics',
      description: 'Learn the fundamentals of organic farming and sustainable practices.',
      duration: '15 min',
      difficulty: 'Beginner',
      category: 'Sustainability',
      icon: Leaf,
    },
    {
      id: '2',
      title: 'Water Management Techniques',
      description: 'Efficient irrigation methods and water conservation strategies.',
      duration: '20 min',
      difficulty: 'Intermediate',
      category: 'Crop Management',
      icon: Droplets,
    },
    {
      id: '3',
      title: 'Soil Testing & Health',
      description: 'Understanding soil nutrients and maintaining soil health.',
      duration: '25 min',
      difficulty: 'Intermediate',
      category: 'Soil Health',
      icon: Sun,
    },
    {
      id: '4',
      title: 'Integrated Pest Management',
      description: 'Natural and chemical-free methods for pest control.',
      duration: '18 min',
      difficulty: 'Advanced',
      category: 'Pest Control',
      icon: Shield,
    },
    {
      id: '5',
      title: 'Market Price Analysis',
      description: 'Understanding market trends and timing your sales.',
      duration: '12 min',
      difficulty: 'Beginner',
      category: 'Market Tips',
      icon: TrendingUp,
    },
    {
      id: '6',
      title: 'Crop Rotation Benefits',
      description: 'How rotating crops improves yield and soil health.',
      duration: '22 min',
      difficulty: 'Intermediate',
      category: 'Sustainability',
      icon: Leaf,
    },
  ];

  const filteredTopics = educationTopics.filter(
    (topic) => selectedCategory === 'All' || topic.category === selectedCategory
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return '#22c55e';
      case 'Intermediate': return '#f59e0b';
      case 'Advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Learn & Grow</Text>
        <Text style={styles.headerSubtitle}>Agricultural knowledge at your fingertips</Text>
      </View>

      {/* Category Filter */}
      <View style={styles.filterSection}>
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

      {/* Education Topics */}
      <ScrollView style={styles.topicsList} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <BookOpen size={24} color="#22c55e" />
          <Text style={styles.sectionTitle}>Educational Resources</Text>
        </View>

        {filteredTopics.map((topic) => (
          <TouchableOpacity key={topic.id} style={styles.topicCard}>
            <View style={styles.topicHeader}>
              <View style={styles.iconContainer}>
                <topic.icon size={24} color="#22c55e" />
              </View>
              <View style={styles.topicInfo}>
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicDescription}>{topic.description}</Text>
              </View>
            </View>

            <View style={styles.topicMeta}>
              <View style={styles.metaItem}>
                <Clock size={16} color="#6b7280" />
                <Text style={styles.metaText}>{topic.duration}</Text>
              </View>
              <View style={[
                styles.difficultyBadge,
                { backgroundColor: getDifficultyColor(topic.difficulty) + '20' }
              ]}>
                <Text style={[
                  styles.difficultyText,
                  { color: getDifficultyColor(topic.difficulty) }
                ]}>
                  {topic.difficulty}
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.startButton}>
              <Play size={16} color="#22c55e" />
              <Text style={styles.startButtonText}>Start Learning</Text>
              <ArrowRight size={16} color="#22c55e" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {/* Quick Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Quick Tips</Text>
          
          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>🌱 Today's Tip</Text>
            <Text style={styles.tipText}>
              Water your crops early morning or late evening to reduce water loss through evaporation and ensure better absorption.
            </Text>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>📈 Market Insight</Text>
            <Text style={styles.tipText}>
              Vegetables typically have higher demand during monsoon season. Plan your sowing calendar accordingly for better profits.
            </Text>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>🌿 Eco-Friendly Practice</Text>
            <Text style={styles.tipText}>
              Use neem oil as a natural pesticide. It's effective against most pests while being safe for beneficial insects.
            </Text>
          </View>
        </View>

        {/* Weather-Based Recommendations */}
        <View style={styles.weatherRecommendations}>
          <Text style={styles.sectionTitle}>Weather-Based Recommendations</Text>
          
          <View style={styles.weatherCard}>
            <View style={styles.weatherHeader}>
              <Sun size={24} color="#f59e0b" />
              <Text style={styles.weatherTitle}>Sunny Weather Ahead</Text>
            </View>
            <Text style={styles.weatherText}>
              Perfect time for harvesting mature crops and drying seeds. Increase watering frequency for young plants.
            </Text>
          </View>
        </View>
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
  topicsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
  },
  topicCard: {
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
  topicHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  topicInfo: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  topicDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  topicMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 14,
    color: '#6b7280',
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
    paddingVertical: 12,
    gap: 8,
  },
  startButtonText: {
    fontSize: 14,
    color: '#22c55e',
    fontWeight: '500',
  },
  tipsSection: {
    marginTop: 24,
    marginBottom: 16,
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#22c55e',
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
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  weatherRecommendations: {
    marginBottom: 32,
  },
  weatherCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  weatherTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  weatherText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});