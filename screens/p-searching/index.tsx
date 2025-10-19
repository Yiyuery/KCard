

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withDelay, interpolate } from 'react-native-reanimated';
import styles from './styles';

interface StepConfig {
  id: string;
  title: string;
  description: string;
  duration: number;
  progress: number;
}

const SearchingScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progressPercentage, setProgressPercentage] = useState(0);
  
  // 动画共享值
  const spinnerRotation = useSharedValue(0);
  const searchIconFloat = useSharedValue(0);
  const textOpacity = useSharedValue(1);
  
  // 步骤配置
  const stepsConfig: StepConfig[] = [
    {
      id: 'step-1',
      title: '搜索资料',
      description: '正在从多个权威来源为您收集信息...',
      duration: 3000,
      progress: 33
    },
    {
      id: 'step-2',
      title: '筛选内容',
      description: '正在智能筛选和整理高质量内容...',
      duration: 2000,
      progress: 66
    },
    {
      id: 'step-3',
      title: '生成卡片',
      description: '正在生成精美的知识卡片...',
      duration: 1500,
      progress: 100
    }
  ];

  // 启动动画
  useEffect(() => {
    // 旋转动画
    spinnerRotation.value = withRepeat(
      withTiming(360, { duration: 1500 }),
      -1,
      false
    );
    
    // 浮动动画
    searchIconFloat.value = withRepeat(
      withTiming(1, { duration: 3000 }),
      -1,
      true
    );
    
    // 透明度动画
    textOpacity.value = withRepeat(
      withTiming(0.7, { duration: 2000 }),
      -1,
      true
    );
  }, []);

  // 进度模拟
  useEffect(() => {
    const simulateProgress = () => {
      if (currentStepIndex < stepsConfig.length) {
        const currentStep = stepsConfig[currentStepIndex];
        setProgressPercentage(currentStep.progress);
        
        if (currentStepIndex < stepsConfig.length - 1) {
          const timer = setTimeout(() => {
            setCurrentStepIndex(prev => prev + 1);
          }, currentStep.duration);
          
          return () => clearTimeout(timer);
        } else {
          // 搜索完成，准备跳转
          const timer = setTimeout(() => {
            const cardId = 'card_' + Date.now();
            router.push(`/p-card_edit_preview?cardId=${cardId}`);
          }, 1000);
          
          return () => clearTimeout(timer);
        }
      }
    };

    const timer = setTimeout(simulateProgress, 500);
    return () => clearTimeout(timer);
  }, [currentStepIndex, router]);

  // 动画样式
  const spinnerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spinnerRotation.value}deg` }],
  }));

  const searchIconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ 
      translateY: interpolate(searchIconFloat.value, [0, 1], [0, -10]) 
    }],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const renderStepIndicator = () => {
    return (
      <View style={styles.stepsContainer}>
        {stepsConfig.map((step, index) => (
          <React.Fragment key={step.id}>
            <View style={styles.stepWrapper}>
              <View style={[
                styles.stepCircle,
                index < currentStepIndex && styles.stepCircleCompleted,
                index === currentStepIndex && styles.stepCircleActive
              ]}>
                <FontAwesome6 
                  name={index < currentStepIndex ? 'check' : 
                        index === 0 ? 'magnifying-glass' : 
                        index === 1 ? 'filter' : 'wand-magic-sparkles'} 
                  size={14} 
                  color="#FFFFFF" 
                />
              </View>
              <Text style={styles.stepText}>{step.title}</Text>
            </View>
            
            {index < stepsConfig.length - 1 && (
              <View style={styles.stepLineContainer}>
                <View style={[
                  styles.stepLine,
                  { width: `${Math.min((currentStepIndex - index) * 100, 100)}%` }
                ]} />
              </View>
            )}
          </React.Fragment>
        ))}
      </View>
    );
  };

  const currentStep = stepsConfig[currentStepIndex];

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <FontAwesome6 name="arrow-left" size={18} color="#6B7280" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>搜索中</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 主加载动画区域 */}
        <View style={styles.mainLoadingArea}>
          {/* 主加载图标 */}
          <View style={styles.spinnerContainer}>
            <Animated.View style={[styles.spinner, spinnerAnimatedStyle]} />
            <Animated.View style={[styles.searchIconContainer, searchIconAnimatedStyle]}>
              <FontAwesome6 name="magnifying-glass" size={24} color="#969FFF" />
            </Animated.View>
          </View>
          
          {/* 主提示文本 */}
          <Animated.Text style={[styles.mainTitle, textAnimatedStyle]}>
            正在{currentStep?.title}
          </Animated.Text>
          <Text style={styles.mainDescription}>
            {currentStep?.description}
          </Text>
        </View>

        {/* 进度条区域 */}
        <View style={styles.progressArea}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>搜索进度</Text>
            <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
          </View>
        </View>

        {/* 步骤指示器 */}
        {renderStepIndicator()}

        {/* 额外信息区域 */}
        <View style={styles.infoArea}>
          <View style={styles.infoCard}>
            <View style={styles.infoIconContainer}>
              <FontAwesome6 name="clock" size={20} color="#969FFF" />
            </View>
            <Text style={styles.infoTitle}>预计完成时间</Text>
            <Text style={styles.estimatedTime}>约 15-30 秒</Text>
            <Text style={styles.infoDescription}>
              搜索时间取决于网络状况和搜索复杂度
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 底部提示区域 */}
      <View style={styles.bottomTip}>
        <FontAwesome6 name="circle-info" size={16} color="#969FFF" />
        <Text style={styles.bottomTipText}>
          KCard正在为您提供最优质的知识内容
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SearchingScreen;

