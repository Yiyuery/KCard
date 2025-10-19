

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

interface ArticleData {
  title: string;
  wechatName: string;
  wechatSubtitle: string;
}

const ExportConfirmScreen = () => {
  const router = useRouter();
  const { cardId } = useLocalSearchParams<{ cardId: string }>();
  
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const [successText, setSuccessText] = useState('');
  const [errorText, setErrorText] = useState('');
  const [articleData, setArticleData] = useState<ArticleData>({
    title: '人工智能概述：从历史到未来的完整指南',
    wechatName: 'KCard',
    wechatSubtitle: '智能知识卡片生成工具'
  });

  useEffect(() => {
    loadArticleData();
  }, [cardId]);

  const loadArticleData = () => {
    // 模拟根据cardId加载文章数据
    const mockArticles: Record<string, ArticleData> = {
      'card1': {
        title: '人工智能概述：从历史到未来的完整指南',
        wechatName: 'KCard',
        wechatSubtitle: '智能知识卡片生成工具'
      },
      'card2': {
        title: '机器学习基础：从零开始学习AI',
        wechatName: 'AI学习社',
        wechatSubtitle: '分享AI知识与技术'
      }
    };

    const article = mockArticles[cardId || 'card1'] || mockArticles['card1'];
    setArticleData(article);
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setShowSuccessMessage(false);
    setShowErrorMessage(false);

    if (type === 'success') {
      setSuccessText(text);
      setShowSuccessMessage(true);
    } else {
      setErrorText(text);
      setShowErrorMessage(true);
    }

    setTimeout(() => {
      setShowSuccessMessage(false);
      setShowErrorMessage(false);
    }, 3000);
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handlePublishPress = async () => {
    setIsPublishing(true);
    
    try {
      // 模拟发布过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 模拟90%成功率
      if (Math.random() > 0.1) {
        showMessage('success', '发布成功！');
        setTimeout(() => {
          handleBackPress();
        }, 1500);
      } else {
        showMessage('error', '发布失败，请重试');
      }
    } catch (error) {
      showMessage('error', '发布失败，请重试');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSaveDraftPress = async () => {
    setIsSavingDraft(true);
    
    try {
      // 模拟保存草稿过程
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 模拟95%成功率
      if (Math.random() > 0.05) {
        showMessage('success', '草稿保存成功！');
        setTimeout(() => {
          handleBackPress();
        }, 1500);
      } else {
        showMessage('error', '保存草稿失败，请重试');
      }
    } catch (error) {
      showMessage('error', '保存草稿失败，请重试');
    } finally {
      setIsSavingDraft(false);
    }
  };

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
        <Text style={styles.headerTitle}>公众号导出确认</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 成功/错误消息 */}
        {showSuccessMessage && (
          <View style={styles.successMessage}>
            <FontAwesome6 name="circle-check" size={16} color="#FFFFFF" />
            <Text style={styles.messageText}>{successText}</Text>
          </View>
        )}

        {showErrorMessage && (
          <View style={styles.errorMessage}>
            <FontAwesome6 name="circle-exclamation" size={16} color="#FFFFFF" />
            <Text style={styles.messageText}>{errorText}</Text>
          </View>
        )}

        {/* 公众号文章预览 */}
        <View style={styles.previewSection}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewTitle}>公众号文章预览</Text>
            <View style={styles.previewDeviceInfo}>
              <FontAwesome6 name="mobile-screen" size={12} color="#6B7280" />
              <Text style={styles.previewDeviceText}>手机预览效果</Text>
            </View>
          </View>

          {/* 公众号文章模拟 */}
          <View style={styles.wechatArticle}>
            {/* 公众号头部 */}
            <LinearGradient
              colors={['#969FFF', '#5147FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.wechatHeader}
            >
              <View style={styles.wechatHeaderContent}>
                <View style={styles.wechatAvatar}>
                  <FontAwesome6 name="user" size={24} color="#FFFFFF" />
                </View>
                <View style={styles.wechatInfo}>
                  <Text style={styles.wechatName}>{articleData.wechatName}</Text>
                  <Text style={styles.wechatSubtitle}>{articleData.wechatSubtitle}</Text>
                </View>
              </View>
            </LinearGradient>

            {/* 文章内容 */}
            <View style={styles.wechatContent}>
              <Text style={styles.articleTitle}>{articleData.title}</Text>
              
              <View style={styles.wechatDivider} />
              
              <Text style={styles.articleParagraph}>
                人工智能（Artificial Intelligence，简称AI）是计算机科学的一个分支，旨在创造能够执行通常需要人类智能的任务的机器和软件系统。随着技术的快速发展，AI已经成为我们生活中不可或缺的一部分。
              </Text>
              
              <Text style={styles.articleSubtitle}>发展历程</Text>
              <View style={styles.articleList}>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>1950年代：</Text>图灵测试提出，AI概念初步形成
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>1960-1970年代：</Text>专家系统兴起，AI第一次浪潮
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>1980-1990年代：</Text>机器学习算法发展，统计学习兴起
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>2000年代至今：</Text>深度学习革命，大语言模型时代
                  </Text>
                </View>
              </View>
              
              <Text style={styles.articleSubtitle}>主要技术分支</Text>
              <View style={styles.articleList}>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>机器学习：</Text>监督学习、无监督学习、强化学习
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>自然语言处理：</Text>文本分析、机器翻译、对话系统
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>计算机视觉：</Text>图像识别、目标检测、图像生成
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>专家系统：</Text>基于规则的智能决策系统
                  </Text>
                </View>
              </View>
              
              <Text style={styles.articleSubtitle}>应用领域</Text>
              <View style={styles.articleList}>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>医疗健康：</Text>疾病诊断、药物研发、医疗影像分析
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>金融服务：</Text>风险评估、欺诈检测、算法交易
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>教育培训：</Text>个性化学习、智能辅导、自动评分
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>交通出行：</Text>自动驾驶、智能交通管理
                  </Text>
                </View>
                <View style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>
                    <Text style={styles.listBold}>娱乐游戏：</Text>AI游戏角色、内容生成
                  </Text>
                </View>
              </View>
              
              <View style={styles.wechatDivider} />
              
              <Text style={styles.articleParagraph}>
                人工智能技术正在以前所未有的速度发展，未来将在更多领域发挥重要作用。了解AI的基础知识，有助于我们更好地把握技术发展趋势，适应智能化时代的到来。
              </Text>
            </View>

            {/* 公众号底部 */}
            <View style={styles.wechatFooter}>
              <View style={styles.wechatFooterContent}>
                <FontAwesome6 name="heart" size={12} color="#EF4444" />
                <Text style={styles.wechatFooterText}>喜欢就点赞、在看、分享吧！</Text>
              </View>
              <Text style={styles.wechatFooterSubtext}>
                本文由KCard自动生成，转载请注明出处
              </Text>
            </View>
          </View>
        </View>

        {/* 操作按钮区域 */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.primaryButton, isPublishing && styles.buttonLoading]}
            onPress={handlePublishPress}
            disabled={isPublishing}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#969FFF', '#5147FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButtonGradient}
            >
              <FontAwesome6 
                name={isPublishing ? "spinner" : "paper-plane"} 
                size={16} 
                color="#FFFFFF" 
                style={isPublishing && styles.spinningIcon}
              />
              <Text style={styles.primaryButtonText}>
                {isPublishing ? '处理中...' : '发布到公众号'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryButton, isSavingDraft && styles.buttonLoading]}
            onPress={handleSaveDraftPress}
            disabled={isSavingDraft}
            activeOpacity={0.8}
          >
            <FontAwesome6 
              name={isSavingDraft ? "spinner" : "floppy-disk"} 
              size={16} 
              color="#1F2937" 
              style={isSavingDraft && styles.spinningIcon}
            />
            <Text style={styles.secondaryButtonText}>
              {isSavingDraft ? '处理中...' : '保存为草稿'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 提示信息 */}
        <View style={styles.tipsSection}>
          <View style={styles.tipsContainer}>
            <View style={styles.tipsHeader}>
              <FontAwesome6 name="circle-info" size={16} color="#2563EB" />
              <Text style={styles.tipsTitle}>温馨提示</Text>
            </View>
            <View style={styles.tipsList}>
              <Text style={styles.tipsItem}>• 发布前请确认文章内容无误</Text>
              <Text style={styles.tipsItem}>• 发布后可在微信公众号后台查看</Text>
              <Text style={styles.tipsItem}>• 保存草稿后可随时继续编辑</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ExportConfirmScreen;

