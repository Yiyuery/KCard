

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface Collection {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  createdAt: string;
  coverImage: string;
}

interface CollectionItemProps {
  collection: Collection;
  onPress: () => void;
  onDelete: () => void;
}

const CollectionItem: React.FC<CollectionItemProps> = ({
  collection,
  onPress,
  onDelete,
}) => {
  // 格式化时间显示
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
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      {/* 封面图区域 */}
      <View style={styles.coverContainer}>
        <Image
          source={{ uri: collection.coverImage }}
          style={styles.coverImage}
          resizeMode="cover"
        />
        <View style={styles.coverOverlay}>
          <Text style={styles.collectionName}>{collection.name}</Text>
        </View>
      </View>

      {/* 内容区域 */}
      <View style={styles.contentContainer}>
        <Text style={styles.description} numberOfLines={2}>
          {collection.description}
        </Text>
        
        <View style={styles.footerContainer}>
          <Text style={styles.metaInfo}>
            {formatTime(collection.createdAt)} · {collection.cardCount}张卡片
          </Text>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDeletePress}
            activeOpacity={0.7}
          >
            <FontAwesome6 name="trash-can" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CollectionItem;

