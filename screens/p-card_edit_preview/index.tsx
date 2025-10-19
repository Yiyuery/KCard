

import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert, KeyboardAvoidingView, Platform, Dimensions, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

interface CardData {
  original_question: string;
  optimized_question: string;
  markdown_content: string;
  source_references: Array<{
    title: string;
    url: string;
  }>;
}

interface CategoryOption {
  value: string;
  label: string;
}

interface StyleOption {
  id: string;
  name: string;
  icon: string;
  gradient: [string, string, ...string[]];
  borderColor: string;
}

const CATEGORIES: CategoryOption[] = [
  { value: '', label: '选择分类' },
  { value: 'technology', label: '科技' },
  { value: 'science', label: '科学' },
  { value: 'history', label: '历史' },
  { value: 'literature', label: '文学' },
  { value: 'mathematics', label: '数学' },
  { value: 'philosophy', label: '哲学' },
  { value: 'art', label: '艺术' },
  { value: 'other', label: '其他' },
];

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'simple',
    name: '简约风格',
    icon: 'palette',
    gradient: ['#f8fafc', '#f1f5f9'],
    borderColor: '#969FFF',
  },
  {
    id: 'business',
    name: '商务风格',
    icon: 'layer-group',
    gradient: ['#f9fafb', '#f3f4f6'],
    borderColor: '#e5e7eb',
  },
  {
    id: 'fresh',
    name: '清新风格',
    icon: 'leaf',
    gradient: ['#f0fdf4', '#ecfdf5'],
    borderColor: '#e5e7eb',
  },
  {
    id: 'creative',
    name: '创意风格',
    icon: 'wand-magic-sparkles',
    gradient: ['#faf5ff', '#f3e8ff'],
    borderColor: '#e5e7eb',
  },
];

const CardEditPreviewScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const tagInputRef = useRef<TextInput>(null);

  // 状态管理
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [tags, setTags] = useState<Set<string>>(new Set());
  const [tagInputValue, setTagInputValue] = useState<string>('');
  const [isEditingMode, setIsEditingMode] = useState<boolean>(false);
  const [isStyleModalVisible, setIsStyleModalVisible] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption>(STYLE_OPTIONS[0]);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // 模拟卡片数据
  const mockCards: Record<string, CardData> = {
    card1: {
      original_question: '什么是人工智能？请详细介绍其发展历程、主要技术分支和应用领域。',
      optimized_question: '人工智能的发展历程、技术分支与应用领域详解',
      markdown_content: `人工智能概述

人工智能（Artificial Intelligence，简称AI）是计算机科学的一个分支，旨在创造能够执行通常需要人类智能的任务的机器和软件系统。

发展历程

• 1950年代：图灵测试提出，AI概念初步形成
• 1960-1970年代：专家系统兴起，AI第一次浪潮
• 1980-1990年代：机器学习算法发展，统计学习兴起
• 2000年代至今：深度学习革命，大语言模型时代

主要技术分支

• 机器学习：监督学习、无监督学习、强化学习
• 自然语言处理：文本分析、机器翻译、对话系统
• 计算机视觉：图像识别、目标检测、图像生成
• 专家系统：基于规则的智能决策系统

应用领域

• 医疗健康：疾病诊断、药物研发、医疗影像分析
• 金融服务：风险评估、欺诈检测、算法交易
• 教育培训：个性化学习、智能辅导、自动评分
• 交通出行：自动驾驶、智能交通管理
• 娱乐游戏：AI游戏角色、内容生成`,
      source_references: [
        {
          title: '维基百科 - 人工智能',
          url: 'https://zh.wikipedia.org/wiki/人工智能',
        },
        {
          title: '百度百科 - 人工智能发展历程',
          url: 'https://baike.baidu.com/item/人工智能/9180',
        },
        {
          title: 'IEEE - 人工智能技术综述',
          url: 'https://ieeexplore.ieee.org/document/9458321',
        },
      ],
    },
  };

  const cardId = (params.cardId as string) || 'card1';
  const cardData = mockCards[cardId] || mockCards.card1;

  // 事件处理函数
  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/p-question_input');
    }
  };

  const handleSavePress = async () => {
    setIsSaving(true);
    try {
      // 模拟保存操作
      await new Promise(resolve => setTimeout(resolve, 1000));
      Alert.alert('保存成功', '卡片数据已保存');
    } catch (error) {
      Alert.alert('保存失败', '请稍后重试');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddTag = () => {
    const tag = tagInputValue.trim();
    if (tag && !tags.has(tag)) {
      setTags(new Set(tags.add(tag)));
      setTagInputValue('');
      tagInputRef.current?.blur();
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const newTags = new Set(tags);
    newTags.delete(tagToRemove);
    setTags(newTags);
  };

  const handleEditModeToggle = () => {
    setIsEditingMode(!isEditingMode);
  };

  const handleStylePress = () => {
    setIsStyleModalVisible(true);
  };

  const handleStyleSelect = (style: StyleOption) => {
    setSelectedStyle(style);
    setIsStyleModalVisible(false);
  };

  const handleExportPress = () => {
    router.push(`/p-export_confirm?cardId=${cardId}`);
  };

  const handleSharePress = () => {
    Alert.alert('分享', '分享功能暂未实现');
  };

  const handleCategorySelect = (categoryValue: string) => {
    setSelectedCategory(categoryValue);
  };

  const renderCategoryPicker = () => {
    return (
      <Modal
        visible={false}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => {}}
          />
          <View style={styles.categoryModalContent}>
            <View style={styles.categoryModalHeader}>
              <Text style={styles.categoryModalTitle}>选择分类</Text>
              <TouchableOpacity onPress={() => {}}>
                <FontAwesome6 name="xmark" size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.categoryList}>
              {CATEGORIES.slice(1).map((category) => (
                <TouchableOpacity
                  key={category.value}
                  style={styles.categoryItem}
                  onPress={() => handleCategorySelect(category.value)}
                >
                  <Text style={styles.categoryItemText}>{category.label}</Text>
                  {selectedCategory === category.value && (
                    <FontAwesome6 name="check" size={16} color="#969FFF" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
  };

  const renderMarkdownContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, index) => {
      if (line.trim() === '') return null;
      
      if (line.startsWith('• ')) {
        return (
          <View key={index} style={styles.listItem}>
            <Text style={styles.listItemText}>{line.substring(2)}</Text>
          </View>
        );
      }
      
      if (line.endsWith('：')) {
        return (
          <Text key={index} style={styles.sectionTitle}>
            {line}
          </Text>
        );
      }
      
      return (
        <Text key={index} style={styles.paragraphText}>
          {line}
        </Text>
      );
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* 顶部导航栏 */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBackPress}
          >
            <FontAwesome6 name="arrow-left" size={18} color="#6b7280" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>卡片编辑</Text>
          <TouchableOpacity 
            style={styles.saveButton}
            onPress={handleSavePress}
            disabled={isSaving}
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? '保存中...' : '保存'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* 问题显示区域 */}
          <View style={styles.questionSection}>
            <Text style={styles.sectionLabel}>问题</Text>
            <Text style={styles.questionContent}>{cardData.original_question}</Text>
          </View>

          {/* 分类和标签区域 */}
          <View style={styles.categoryTagsSection}>
            <View style={styles.categoryContainer}>
              <Text style={styles.sectionLabel}>分类</Text>
              <TouchableOpacity 
                style={styles.categorySelector}
                onPress={() => {}}
              >
                <Text style={[
                  styles.categorySelectorText,
                  !selectedCategory && styles.categorySelectorPlaceholder
                ]}>
                  {selectedCategory 
                    ? CATEGORIES.find(c => c.value === selectedCategory)?.label 
                    : '选择分类'
                  }
                </Text>
                <FontAwesome6 name="chevron-down" size={12} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <View style={styles.tagsContainer}>
              <Text style={styles.sectionLabel}>标签</Text>
              <View style={styles.tagsWrapper}>
                {Array.from(tags).map((tag, index) => (
                  <View key={index} style={styles.tagItem}>
                    <Text style={styles.tagText}>{tag}</Text>
                    <TouchableOpacity
                      style={styles.tagRemoveButton}
                      onPress={() => handleRemoveTag(tag)}
                    >
                      <FontAwesome6 name="xmark" size={10} color="#969FFF" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
              <View style={styles.tagInputWrapper}>
                <TextInput
                  ref={tagInputRef}
                  style={styles.tagInput}
                  placeholder="输入标签，按回车添加"
                  value={tagInputValue}
                  onChangeText={setTagInputValue}
                  onSubmitEditing={handleAddTag}
                  returnKeyType="done"
                />
                <TouchableOpacity 
                  style={styles.addTagButton}
                  onPress={handleAddTag}
                >
                  <FontAwesome6 name="plus" size={16} color="#ffffff" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* 卡片预览区域 */}
          <View style={styles.previewSection}>
            <View style={styles.previewHeader}>
              <Text style={styles.previewTitle}>卡片预览</Text>
              <View style={styles.previewActions}>
                <TouchableOpacity 
                  style={styles.previewActionButton}
                  onPress={handleEditModeToggle}
                >
                  <FontAwesome6 
                    name={isEditingMode ? "eye" : "pen-to-square"} 
                    size={12} 
                    color="#6b7280" 
                  />
                  <Text style={styles.previewActionButtonText}>
                    {isEditingMode ? '预览' : '编辑'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.previewActionButton}
                  onPress={handleStylePress}
                >
                  <FontAwesome6 name="palette" size={12} color="#6b7280" />
                  <Text style={styles.previewActionButtonText}>样式</Text>
                </TouchableOpacity>
              </View>
            </View>

            <LinearGradient
              colors={selectedStyle.gradient}
              style={[
                styles.cardPreview,
                isEditingMode && styles.cardPreviewEditing
              ]}
            >
              <View style={styles.cardContent}>
                {renderMarkdownContent(cardData.markdown_content)}
              </View>

              {/* 引用来源 */}
              <View style={styles.referencesSection}>
                <Text style={styles.referencesTitle}>引用来源</Text>
                {cardData.source_references.map((reference, index) => (
                  <View key={index} style={styles.referenceItem}>
                    <Text style={styles.referenceTitle}>{reference.title}</Text>
                    <Text style={styles.referenceUrl}>{reference.url}</Text>
                  </View>
                ))}
              </View>
            </LinearGradient>
          </View>

          {/* 操作按钮区域 */}
          <View style={styles.actionButtonsSection}>
            <TouchableOpacity 
              style={styles.exportButton}
              onPress={handleExportPress}
            >
              <LinearGradient
                colors={['#969FFF', '#5147FF']}
                style={styles.exportButtonGradient}
              >
                <FontAwesome6 name="weixin" size={16} color="#ffffff" />
                <Text style={styles.exportButtonText}>导出公众号文章</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.shareButton}
              onPress={handleSharePress}
            >
              <FontAwesome6 name="share-nodes" size={16} color="#1f2937" />
              <Text style={styles.shareButtonText}>分享卡片</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* 样式选择弹窗 */}
        <Modal
          visible={isStyleModalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setIsStyleModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity 
              style={styles.modalBackdrop}
              activeOpacity={1}
              onPress={() => setIsStyleModalVisible(false)}
            />
            <View style={styles.styleModalContent}>
              <View style={styles.styleModalHeader}>
                <Text style={styles.styleModalTitle}>选择样式</Text>
                <TouchableOpacity 
                  style={styles.styleModalCloseButton}
                  onPress={() => setIsStyleModalVisible(false)}
                >
                  <FontAwesome6 name="xmark" size={16} color="#6b7280" />
                </TouchableOpacity>
              </View>
              <View style={styles.styleOptionsGrid}>
                {STYLE_OPTIONS.map((style) => (
                  <TouchableOpacity
                    key={style.id}
                    style={[
                      styles.styleOption,
                      selectedStyle.id === style.id && styles.styleOptionSelected,
                      { borderColor: style.borderColor }
                    ]}
                    onPress={() => handleStyleSelect(style)}
                  >
                    <LinearGradient
                      colors={style.gradient}
                      style={styles.styleOptionGradient}
                    >
                      <View style={styles.styleOptionIcon}>
                        <FontAwesome6 
                          name={style.icon as any} 
                          size={24} 
                          color={selectedStyle.id === style.id ? '#969FFF' : '#6b7280'} 
                        />
                      </View>
                      <Text style={styles.styleOptionText}>{style.name}</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </Modal>

        {renderCategoryPicker()}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CardEditPreviewScreen;

