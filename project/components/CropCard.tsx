import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Star, TrendingUp, Leaf, DollarSign } from 'lucide-react-native';

interface CropCardProps {
  name: string;
  yieldScore: number;
  profitScore: number;
  sustainabilityScore: number;
  marketDemand: 'High' | 'Medium' | 'Low';
  reason: string;
  onPress?: () => void;
}

export default function CropCard({
  name,
  yieldScore,
  profitScore,
  sustainabilityScore,
  marketDemand,
  reason,
  onPress,
}: CropCardProps) {
  const ScoreBar = ({ score, color }: { score: number; color: string }) => (
    <View style={styles.scoreBarContainer}>
      <View style={styles.scoreBar}>
        <View style={[styles.scoreBarFill, { width: `${score}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.scoreText}>{score}%</Text>
    </View>
  );

  const getDemandColor = () => {
    switch (marketDemand) {
      case 'High': return '#22c55e';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.cropName}>{name}</Text>
        <View style={[styles.demandBadge, { backgroundColor: getDemandColor() + '20' }]}>
          <TrendingUp size={12} color={getDemandColor()} />
          <Text style={[styles.demandText, { color: getDemandColor() }]}>
            {marketDemand} Demand
          </Text>
        </View>
      </View>

      <Text style={styles.reason}>{reason}</Text>

      <View style={styles.scoresContainer}>
        <View style={styles.scoreRow}>
          <View style={styles.scoreIcon}>
            <Leaf size={16} color="#22c55e" />
          </View>
          <Text style={styles.scoreLabel}>Yield</Text>
          <ScoreBar score={yieldScore} color="#22c55e" />
        </View>

        <View style={styles.scoreRow}>
          <View style={styles.scoreIcon}>
            <DollarSign size={16} color="#f59e0b" />
          </View>
          <Text style={styles.scoreLabel}>Profit</Text>
          <ScoreBar score={profitScore} color="#f59e0b" />
        </View>

        <View style={styles.scoreRow}>
          <View style={styles.scoreIcon}>
            <Star size={16} color="#3b82f6" />
          </View>
          <Text style={styles.scoreLabel}>Sustainability</Text>
          <ScoreBar score={sustainabilityScore} color="#3b82f6" />
        </View>
      </View>
    </TouchableOpacity>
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
  header: {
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  demandText: {
    fontSize: 12,
    fontWeight: '600',
  },
  reason: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  scoresContainer: {
    gap: 12,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scoreIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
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
    gap: 8,
  },
  scoreBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e5e7eb',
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
    minWidth: 32,
    textAlign: 'right',
  },
});