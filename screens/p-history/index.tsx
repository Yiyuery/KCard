

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, RefreshControl, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import HistoryCard from './components/HistoryCard';

interface HistoryCardData {
  id: string;
  originalQuestion: string;
  createdAt: string;
  summary: string;
  category: string;
  tags: string[];
}

const HistoryScreen = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');
  const [historyData, setHistoryData] = useState<HistoryCardData[]>([]);
  const [filteredData, setFilteredData] = useState<HistoryCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 模拟历史卡片数据
  const mockHistoryData: HistoryCardData[] = [
    {
      id: 'card_001',
      originalQuestion: '什么是人工智能？请详细介绍其发展历程、主要技术分支和应用领域。',
      createdAt: '2024-01-15 14:30',
      summary: '人工智能（AI）是计算机科学的一个分支，旨在创造能够执行通常需要人类智能的任务的机器和软件系统。本文详细介绍了AI的发展历程、主要技术分支和应用领域。',
      category: '科技',
      tags: ['人工智能', '机器学习', '技术']
    },
    {
      id: 'card_002',
      originalQuestion: '区块链技术的工作原理是什么？有哪些实际应用场景？',
      createdAt: '2024-01-14 16:45',
      summary: '区块链是一种分布式账本技术，通过去中心化和加密算法确保数据的安全性和透明性。本文深入解析了区块链的工作原理和各种应用场景。',
      category: '金融科技',
      tags: ['区块链', '加密货币', '金融']
    },
    {
      id: 'card_003',
      originalQuestion: '如何学习前端开发？请推荐学习路径和资源。',
      createdAt: '2024-01-13 10:20',
      summary: '前端开发是Web开发的重要组成部分，涉及HTML、CSS、JavaScript等技术。本文提供了系统的学习路径和优质的学习资源推荐。',
      category: '编程',
      tags: ['前端开发', 'JavaScript', '学习']
    },
    {
      id: 'card_004',
      originalQuestion: '量子计算的基本原理和发展现状。',
      createdAt: '2024-01-12 19:10',
      summary: '量子计算利用量子力学原理进行信息处理，具有远超传统计算机的计算潜力。本文介绍了量子计算的基本原理、主要挑战和最新发展。',
      category: '科学',
      tags: ['量子计算', '物理学', '科技']
    },
    {
      id: 'card_005',
      originalQuestion: '健康饮食的基本原则是什么？如何制定合理的饮食计划？',
      createdAt: '2024-01-11 08:30',
      summary: '健康饮食是维持身体健康的重要因素。本文总结了健康饮食的基本原则，并提供了制定个性化饮食计划的实用方法。',
      category: '健康',
      tags: ['健康饮食', '营养', '生活方式']
    }
  ];

  useEffect(() => {
    loadHistoryData();
  }, []);

  useEffect(() => {
    filterHistoryData();
  }, [searchText, historyData]);

  const loadHistoryData = async () => {
    try {
      setIsLoading(true);
      // 模拟加载延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      setHistoryData(mockHistoryData);
    } catch (error) {
      console.error('加载历史数据失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await loadHistoryData();
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const filterHistoryData = () => {
    if (!searchText.trim()) {
      setFilteredData(historyData);
      return;
    }

    const filtered = historyData.filter(card =>
      card.originalQuestion.toLowerCase().includes(searchText.toLowerCase()) ||
      card.summary.toLowerCase().includes(searchText.toLowerCase()) ||
      card.category.toLowerCase().includes(searchText.toLowerCase()) ||
      card.tags.some(tag => tag.toLowerCase().includes(searchText.toLowerCase()))
    );

    setFilteredData(filtered);
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/p-question_input');
    }
  };

  const handleClearSearch = () => {
    setSearchText('');
  };

  const handleCardPress = (cardId: string) => {
    router.push(`/p-card_edit_preview?cardId=${cardId}`);
  };

  const handleDeleteCard = (cardId: string) => {
    Alert.alert(
      '删除卡片',
      '确定要删除这张卡片吗？删除后无法恢复。',
      [
        {
          text: '取消',
          style: 'cancel',
        },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => {
            setHistoryData(prev => prev.filter(card => card.id !== cardId));
            showToast('卡片已删除');
          },
        },
      ]
    );
  };

  const handleCreateFirstCard = () => {
    router.push('/p-question_input');
  };

  const showToast = (message: string) => {
    // 简化的Toast实现，实际项目中可以使用更完善的Toast库
    Alert.alert('提示', message);
  };

  const renderHistoryCard = ({ item }: { item: HistoryCardData }) => (
    <HistoryCard
      card={item}
      onPress={() => handleCardPress(item.id)}
      onDelete={() => handleDeleteCard(item.id)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <FontAwesome6 name="clock-rotate-left" size={48} color="#6B7280" style={styles.emptyStateIcon} />
      <Text style={styles.emptyStateTitle}>暂无历史记录</Text>
      <Text style={styles.emptyStateSubtitle}>您还没有生成过知识卡片</Text>
      <TouchableOpacity style={styles.createFirstCardButton} onPress={handleCreateFirstCard}>
        <FontAwesome6 name="plus" size={14} color="#969FFF" style={styles.createFirstCardIcon} />
        <Text style={styles.createFirstCardText}>创建第一张卡片</Text>
      </TouchableOpacity>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <View style={styles.loadingSpinner} />
      <Text style={styles.loadingText}>加载中...</Text>
    </View>
  );

  const renderListHeader = () => (
    <View style={styles.searchSection}>
      <View style={styles.searchContainer}>
        <FontAwesome6 name="magnifying-glass" size={16} color="#6B7280" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="搜索历史卡片..."
          placeholderTextColor="#6B7280"
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText.length > 0 && (
          <TouchableOpacity style={styles.clearSearchButton} onPress={handleClearSearch}>
            <FontAwesome6 name="xmark" size={14} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>历史记录</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* 主要内容 */}
      {isLoading ? (
        renderLoadingState()
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderHistoryCard}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={renderListHeader}
          ListEmptyComponent={renderEmptyState}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={['#969FFF']}
              tintColor="#969FFF"
            />
          }
        />
      )}
    </SafeAreaView>
  );
};

export default HistoryScreen;

