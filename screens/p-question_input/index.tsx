

import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

interface SearchParameters {
  scope: string;
  language: string;
  timeRange: string;
}

const QuestionInputScreen = () => {
  const router = useRouter();
  const textInputRef = useRef<TextInput>(null);
  
  // 状态管理
  const [questionText, setQuestionText] = useState('');
  const [isParamsExpanded, setIsParamsExpanded] = useState(false);
  const [showOptimizationSuggestion, setShowOptimizationSuggestion] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestedQuestion, setSuggestedQuestion] = useState('');
  
  // 搜索参数状态
  const [searchParameters, setSearchParameters] = useState<SearchParameters>({
    scope: '全网',
    language: '中文',
    timeRange: '不限',
  });

  // 字符计数
  const characterCount = questionText.length;
  const maxCharacters = 500;
  const isGenerateButtonEnabled = characterCount > 0 && !isGenerating;

  // 处理问题输入
  const handleQuestionTextChange = (text: string) => {
    if (text.length <= maxCharacters) {
      setQuestionText(text);
      
      // 显示/隐藏优化建议
      if (text.length > 10) {
        showOptimizationSuggestionText(text);
      } else {
        setShowOptimizationSuggestion(false);
      }
    }
  };

  // 显示优化建议
  const showOptimizationSuggestionText = (originalText: string) => {
    const suggestions = [
      `${originalText}请详细介绍其基本概念、发展历程和实际应用。`,
      `什么是${originalText}？请从定义、特点和应用三个方面进行说明。`,
      `关于${originalText}，我想了解其工作原理、主要优势和未来发展趋势。`
    ];
    
    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
    setSuggestedQuestion(randomSuggestion);
    setShowOptimizationSuggestion(true);
  };

  // 清空输入
  const handleClearInput = () => {
    setQuestionText('');
    setShowOptimizationSuggestion(false);
    textInputRef.current?.blur();
  };

  // 应用优化建议
  const handleApplySuggestion = () => {
    setQuestionText(suggestedQuestion);
    setShowOptimizationSuggestion(false);
  };

  // 切换搜索参数展开状态
  const handleToggleSearchParams = () => {
    setIsParamsExpanded(!isParamsExpanded);
  };

  // 处理参数选择
  const handleParameterSelect = (type: keyof SearchParameters, value: string) => {
    setSearchParameters(prev => ({
      ...prev,
      [type]: value,
    }));
  };

  // 生成知识卡片
  const handleGenerateCard = async () => {
    if (!questionText.trim()) {
      Alert.alert('提示', '请输入问题或主题');
      return;
    }

    setIsGenerating(true);
    
    try {
      // 模拟生成过程
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 跳转到搜索中页面
      router.push({
        pathname: '/p-searching',
        params: {
          question: questionText,
          parameters: JSON.stringify(searchParameters),
        },
      });
    } catch (error) {
      Alert.alert('错误', '生成卡片失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  // 跳转到个人设置
  const handleProfilePress = () => {
    router.push('/p-settings');
  };

  // 渲染参数选项
  const renderParameterOption = (
    type: keyof SearchParameters,
    value: string,
    label: string,
    icon?: string
  ) => {
    const isSelected = searchParameters[type] === value;
    
    return (
      <TouchableOpacity
        key={value}
        style={[
          styles.parameterOption,
          isSelected && styles.parameterOptionSelected,
        ]}
        onPress={() => handleParameterSelect(type, value)}
        activeOpacity={0.7}
      >
        {icon && (
          <FontAwesome6
            name={icon}
            style={[
              styles.parameterOptionIcon,
              isSelected && styles.parameterOptionIconSelected,
            ]}
          />
        )}
        <Text
          style={[
            styles.parameterOptionText,
            isSelected && styles.parameterOptionTextSelected,
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 顶部导航栏 */}
          <View style={styles.topNavigation}>
            <View style={styles.navigationLeft}>
              <LinearGradient
                colors={['#969FFF', '#5147FF']}
                style={styles.appIcon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <FontAwesome6 name="brain" size={16} color="#FFFFFF" />
              </LinearGradient>
              <Text style={styles.appTitle}>KCard</Text>
            </View>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={handleProfilePress}
              activeOpacity={0.7}
            >
              <FontAwesome6 name="user" size={18} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* 欢迎区域 */}
          <LinearGradient
            colors={['rgba(150, 159, 255, 0.1)', 'rgba(81, 71, 255, 0.1)']}
            style={styles.welcomeSection}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.welcomeContent}>
              <LinearGradient
                colors={['#969FFF', '#5147FF']}
                style={styles.welcomeIcon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <FontAwesome6 name="wand-magic-sparkles" size={20} color="#FFFFFF" />
              </LinearGradient>
              <View style={styles.welcomeTextContainer}>
                <Text style={styles.welcomeTitle}>开始智能搜索</Text>
                <Text style={styles.welcomeSubtitle}>输入任何问题，AI将为您生成知识卡片</Text>
              </View>
            </View>
          </LinearGradient>

          {/* 问题输入区域 */}
          <View style={styles.questionSection}>
            <Text style={styles.questionSectionTitle}>您想了解什么？</Text>
            <View style={styles.questionInputContainer}>
              <TextInput
                ref={textInputRef}
                style={styles.questionInput}
                placeholder="请输入您的问题或主题，例如：&#10;• 什么是人工智能？&#10;• 如何学习机器学习？&#10;• 量子计算的基本原理？"
                placeholderTextColor="#9CA3AF"
                value={questionText}
                onChangeText={handleQuestionTextChange}
                multiline
                maxLength={maxCharacters}
                textAlignVertical="top"
              />
              <View style={styles.questionInputFooter}>
                <Text style={styles.characterCount}>
                  {characterCount}/{maxCharacters}
                </Text>
                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={handleClearInput}
                  activeOpacity={0.7}
                >
                  <FontAwesome6 name="eraser" size={12} color="#6B7280" />
                  <Text style={styles.clearButtonText}>清空</Text>
                </TouchableOpacity>
              </View>

              {/* 问题优化建议 */}
              {showOptimizationSuggestion && (
                <View style={styles.optimizationSuggestion}>
                  <View style={styles.optimizationSuggestionContent}>
                    <FontAwesome6 name="lightbulb" size={16} color="#0EA5E9" />
                    <View style={styles.optimizationSuggestionTextContainer}>
                      <Text style={styles.optimizationSuggestionTitle}>建议优化问题：</Text>
                      <Text style={styles.optimizationSuggestionText}>
                        {suggestedQuestion}
                      </Text>
                      <TouchableOpacity
                        style={styles.applySuggestionButton}
                        onPress={handleApplySuggestion}
                        activeOpacity={0.7}
                      >
                        <FontAwesome6 name="check" size={10} color="#2563EB" />
                        <Text style={styles.applySuggestionButtonText}>应用建议</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* 搜索参数设置 */}
          <View style={styles.searchParamsContainer}>
            <TouchableOpacity
              style={styles.searchParamsToggle}
              onPress={handleToggleSearchParams}
              activeOpacity={0.7}
            >
              <View style={styles.searchParamsToggleLeft}>
                <FontAwesome6 name="sliders" size={18} color="#969FFF" />
                <Text style={styles.searchParamsToggleText}>搜索参数设置</Text>
              </View>
              <FontAwesome6
                name="chevron-down"
                size={14}
                color="#6B7280"
                style={[
                  styles.searchParamsArrow,
                  isParamsExpanded && styles.searchParamsArrowRotated,
                ]}
              />
            </TouchableOpacity>

            {isParamsExpanded && (
              <View style={styles.searchParamsSection}>
                {/* 搜索范围 */}
                <View style={styles.searchParamsGroup}>
                  <Text style={styles.searchParamsGroupTitle}>搜索范围</Text>
                  <View style={styles.searchParamsGrid}>
                    {renderParameterOption('scope', '全网', '全网', 'globe')}
                    {renderParameterOption('scope', '学术论文', '学术论文', 'graduation-cap')}
                    {renderParameterOption('scope', '新闻资讯', '新闻资讯', 'newspaper')}
                    {renderParameterOption('scope', '专业书籍', '专业书籍', 'book')}
                  </View>
                </View>

                {/* 语言偏好 */}
                <View style={[styles.searchParamsGroup, styles.searchParamsGroupBorder]}>
                  <Text style={styles.searchParamsGroupTitle}>语言偏好</Text>
                  <View style={styles.searchParamsRow}>
                    {renderParameterOption('language', '中文', '中文')}
                    {renderParameterOption('language', '英文', '英文')}
                    {renderParameterOption('language', '双语', '双语')}
                  </View>
                </View>

                {/* 时间范围 */}
                <View style={[styles.searchParamsGroup, styles.searchParamsGroupBorder]}>
                  <Text style={styles.searchParamsGroupTitle}>时间范围</Text>
                  <View style={styles.searchParamsGrid}>
                    {renderParameterOption('timeRange', '不限', '不限')}
                    {renderParameterOption('timeRange', '近一周', '近一周')}
                    {renderParameterOption('timeRange', '近一月', '近一月')}
                    {renderParameterOption('timeRange', '近一年', '近一年')}
                  </View>
                </View>
              </View>
            )}
          </View>

          {/* 生成卡片按钮 */}
          <View style={styles.generateSection}>
            <TouchableOpacity
              style={[
                styles.generateButton,
                !isGenerateButtonEnabled && styles.generateButtonDisabled,
              ]}
              onPress={handleGenerateCard}
              disabled={!isGenerateButtonEnabled}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={isGenerateButtonEnabled ? ['#969FFF', '#5147FF'] : ['#D1D5DB', '#D1D5DB']}
                style={styles.generateButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <FontAwesome6
                  name={isGenerating ? 'spinner' : 'wand-magic-sparkles'}
                  size={16}
                  color="#FFFFFF"
                  style={isGenerating && styles.spinningIcon}
                />
                <Text style={styles.generateButtonText}>
                  {isGenerating ? '生成中...' : '生成知识卡片'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
            <Text style={styles.generateButtonSubtext}>
              点击后AI将为您搜索并生成结构化知识卡片
            </Text>
          </View>

          {/* 使用提示 */}
          <View style={styles.tipsSection}>
            <View style={styles.tipsContainer}>
              <View style={styles.tipsHeader}>
                <FontAwesome6 name="lightbulb" size={16} color="#EAB308" />
                <Text style={styles.tipsTitle}>使用提示</Text>
              </View>
              <View style={styles.tipsList}>
                <Text style={styles.tipsItem}>• 问题描述越详细，生成的卡片质量越高</Text>
                <Text style={styles.tipsItem}>• 支持中英文提问，建议使用完整的问句</Text>
                <Text style={styles.tipsItem}>• 可通过参数设置调整搜索范围和结果</Text>
                <Text style={styles.tipsItem}>• 生成的卡片可编辑并导出为公众号文章</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default QuestionInputScreen;

