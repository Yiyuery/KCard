

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Modal, Alert, RefreshControl, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import CollectionItem from './components/CollectionItem';
import CreateCollectionModal from './components/CreateCollectionModal';

interface Collection {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  createdAt: string;
  coverImage: string;
}

const CardCollectionScreen = () => {
  const router = useRouter();
  
  // 状态管理
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [collections, setCollections] = useState<Collection[]>([]);

  // 模拟数据
  const mockCollectionsData: Collection[] = [
    {
      id: 'collection_001',
      name: '人工智能学习',
      description: '包含人工智能相关的知识卡片',
      cardCount: 5,
      createdAt: '2024-01-15 14:30',
      coverImage: 'https://s.coze.cn/image/0_DMprZENbw/'
    },
    {
      id: 'collection_002',
      name: '前端开发笔记',
      description: '前端开发技术相关的知识卡片',
      cardCount: 3,
      createdAt: '2024-01-14 16:45',
      coverImage: 'https://s.coze.cn/image/y8uTcVAU8XE/'
    },
    {
      id: 'collection_003',
      name: '健康生活方式',
      description: '健康饮食、运动和生活习惯的知识卡片',
      cardCount: 7,
      createdAt: '2024-01-13 10:20',
      coverImage: 'https://s.coze.cn/image/O0o3bHq8J0I/'
    }
  ];

  // 初始化数据加载
  useEffect(() => {
    loadCollectionsData();
  }, []);

  // 加载数据
  const loadCollectionsData = useCallback(async () => {
    try {
      setIsLoading(true);
      // 模拟网络请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCollections(mockCollectionsData);
    } catch (error) {
      console.error('加载卡集数据失败:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 下拉刷新
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await loadCollectionsData();
    } finally {
      setIsRefreshing(false);
    }
  }, [loadCollectionsData]);

  // 搜索过滤
  const filteredCollections = collections.filter(collection =>
    collection.name.toLowerCase().includes(searchText.toLowerCase()) ||
    collection.description.toLowerCase().includes(searchText.toLowerCase())
  );

  // 处理返回按钮
  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/p-question_input');
    }
  };

  // 处理创建卡集
  const handleCreateCollection = (name: string, description: string) => {
    const newCollection: Collection = {
      id: `collection_${Date.now()}`,
      name,
      description,
      cardCount: 0,
      createdAt: new Date().toLocaleString('zh-CN'),
      coverImage: 'https://s.coze.cn/image/vNSaTq5BP9o/'
    };
    
    setCollections(prev => [newCollection, ...prev]);
    setIsCreateModalVisible(false);
    
    // 显示成功提示
    Alert.alert('成功', '卡集创建成功');
  };

  // 处理删除卡集
  const handleDeleteCollection = (collectionId: string) => {
    Alert.alert(
      '确认删除',
      '确定要删除这个卡集吗？删除后无法恢复。',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => {
            setCollections(prev => prev.filter(item => item.id !== collectionId));
            Alert.alert('成功', '卡集已删除');
          }
        }
      ]
    );
  };

  // 处理卡集点击
  const handleCollectionPress = (collectionId: string) => {
    Alert.alert('提示', `查看卡集ID: ${collectionId} 的详情`);
  };

  // 清空搜索
  const handleClearSearch = () => {
    setSearchText('');
  };

  // 渲染空状态
  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <FontAwesome6 name="layer-group" size={48} color="#6B7280" style={styles.emptyStateIcon} />
      <Text style={styles.emptyStateTitle}>暂无卡集</Text>
      <Text style={styles.emptyStateDescription}>您还没有创建任何卡集</Text>
      <TouchableOpacity
        style={styles.createFirstCollectionButton}
        onPress={() => setIsCreateModalVisible(true)}
      >
        <FontAwesome6 name="plus" size={14} color="#969FFF" style={styles.createFirstCollectionIcon} />
        <Text style={styles.createFirstCollectionText}>创建第一个卡集</Text>
      </TouchableOpacity>
    </View>
  );

  // 渲染加载状态
  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <View style={styles.loadingSpinner} />
      <Text style={styles.loadingText}>加载中...</Text>
    </View>
  );

  // 渲染列表头部
  const renderListHeader = () => (
    <View style={styles.searchSection}>
      <View style={styles.searchInputWrapper}>
        <FontAwesome6 name="magnifying-glass" size={16} color="#6B7280" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="搜索卡集..."
          placeholderTextColor="#6B7280"
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={handleClearSearch} style={styles.clearSearchButton}>
            <FontAwesome6 name="xmark" size={14} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  // 渲染卡集项
  const renderCollectionItem = ({ item }: { item: Collection }) => (
    <CollectionItem
      collection={item}
      onPress={() => handleCollectionPress(item.id)}
      onDelete={() => handleDeleteCollection(item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>卡集管理</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => setIsCreateModalVisible(true)}
        >
          <FontAwesome6 name="plus" size={18} color="#969FFF" />
        </TouchableOpacity>
      </View>

      {/* 主要内容 */}
      <View style={styles.mainContent}>
        {isLoading ? (
          renderLoadingState()
        ) : filteredCollections.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={filteredCollections}
            renderItem={renderCollectionItem}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={renderListHeader}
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
      </View>

      {/* 创建卡集弹窗 */}
      <CreateCollectionModal
        visible={isCreateModalVisible}
        onClose={() => setIsCreateModalVisible(false)}
        onCreate={handleCreateCollection}
      />
    </SafeAreaView>
  );
};

export default CardCollectionScreen;

