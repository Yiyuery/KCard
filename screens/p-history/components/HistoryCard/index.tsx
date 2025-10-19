

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface HistoryCardData {
  id: string;
  originalQuestion: string;
  createdAt: string;
  summary: string;
  category: string;
  tags: string[];
}

interface HistoryCardProps {
  card: HistoryCardData;
  onPress: () => void;
  onDelete: () => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ card, onPress, onDelete }) => {
  const formatTime = (timeString: string): string => {
    const date = new Date(timeString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffHours < 1) {
      return '刚刚';
    } else if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  };

  const handleDeletePress = (event: any) => {
    event.stopPropagation();
    onDelete();
  };

  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderContent}>
          <Text style={styles.cardQuestion} numberOfLines={2}>
            {card.originalQuestion}
          </Text>
          <Text style={styles.cardTime}>
            {formatTime(card.createdAt)}
          </Text>
        </View>
        <FontAwesome6 name="chevron-right" size={14} color="#6B7280" style={styles.cardArrow} />
      </View>

      <Text style={styles.cardSummary} numberOfLines={2}>
        {card.summary}
      </Text>

      <View style={styles.cardFooter}>
        <View style={styles.cardTags}>
          {card.category && (
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{card.category}</Text>
            </View>
          )}
          {card.tags.slice(0, 2).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
          {card.tags.length > 2 && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>+{card.tags.length - 2}</Text>
            </View>
          )}
        </View>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDeletePress}>
          <FontAwesome6 name="trash-can" size={14} color="#6B7280" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default HistoryCard;

