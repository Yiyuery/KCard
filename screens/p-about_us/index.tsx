

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './styles';

const AboutUsScreen = () => {
  const router = useRouter();

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handlePrivacyPolicyPress = () => {
    Alert.alert('隐私政策', '即将打开隐私政策页面');
    console.log('需要调用第三方接口打开隐私政策页面');
  };

  const handleUserAgreementPress = () => {
    Alert.alert('用户协议', '即将打开用户协议页面');
    console.log('需要调用第三方接口打开用户协议页面');
  };

  const handleEmailPress = async () => {
    const email = 'support@kcard.com';
    const url = `mailto:${email}`;
    
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('错误', '无法打开邮件客户端');
      }
    } catch (error) {
      Alert.alert('错误', '打开邮件客户端失败');
    }
  };

  const handleWebsitePress = async () => {
    const website = 'https://www.kcard.com';
    
    try {
      const supported = await Linking.canOpenURL(website);
      if (supported) {
        await Linking.openURL(website);
      } else {
        Alert.alert('错误', '无法打开浏览器');
      }
    } catch (error) {
      Alert.alert('错误', '打开浏览器失败');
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
        <Text style={styles.headerTitle}>关于我们</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* App Logo 和名称 */}
        <View style={styles.appInfoSection}>
          <LinearGradient
            colors={['#969FFF', '#5147FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.appLogo}
          >
            <FontAwesome6 name="brain" size={32} color="#FFFFFF" />
          </LinearGradient>
          <Text style={styles.appName}>KCard</Text>
          <Text style={styles.appSlogan}>AI智能知识卡片生成助手</Text>
          <View style={styles.versionInfo}>
            <Text style={styles.versionText}>版本 1.0.0</Text>
          </View>
        </View>

        {/* 功能介绍 */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>产品介绍</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <FontAwesome6 name="magnifying-glass" size={14} color="#969FFF" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>智能搜索</Text>
                <Text style={styles.featureDescription}>多源数据检索，快速获取权威信息</Text>
              </View>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <FontAwesome6 name="layer-group" size={14} color="#969FFF" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>知识卡片</Text>
                <Text style={styles.featureDescription}>结构化整理，生成精美知识卡片</Text>
              </View>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <FontAwesome6 name="weixin" size={14} color="#969FFF" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>一键导出</Text>
                <Text style={styles.featureDescription}>快速转换为公众号文章格式</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 法律条款 */}
        <View style={styles.legalSection}>
          <Text style={styles.sectionTitle}>法律条款</Text>
          <View style={styles.legalList}>
            <TouchableOpacity 
              style={styles.legalItem} 
              onPress={handlePrivacyPolicyPress}
              activeOpacity={0.7}
            >
              <View style={styles.legalItemLeft}>
                <View style={[styles.legalIcon, styles.privacyIcon]}>
                  <FontAwesome6 name="shield-halved" size={14} color="#2563EB" />
                </View>
                <Text style={styles.legalItemText}>隐私政策</Text>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.legalItem} 
              onPress={handleUserAgreementPress}
              activeOpacity={0.7}
            >
              <View style={styles.legalItemLeft}>
                <View style={[styles.legalIcon, styles.agreementIcon]}>
                  <FontAwesome6 name="file-contract" size={14} color="#059669" />
                </View>
                <Text style={styles.legalItemText}>用户协议</Text>
              </View>
              <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 联系我们 */}
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>联系我们</Text>
          <View style={styles.contactList}>
            <TouchableOpacity 
              style={styles.contactItem} 
              onPress={handleEmailPress}
              activeOpacity={0.7}
            >
              <View style={[styles.contactIcon, styles.emailIcon]}>
                <FontAwesome6 name="envelope" size={14} color="#EA580C" />
              </View>
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>客服邮箱</Text>
                <Text style={styles.contactValue}>support@kcard.com</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.contactItem} 
              onPress={handleWebsitePress}
              activeOpacity={0.7}
            >
              <View style={[styles.contactIcon, styles.websiteIcon]}>
                <FontAwesome6 name="globe" size={14} color="#7C3AED" />
              </View>
              <View style={styles.contactContent}>
                <Text style={styles.contactLabel}>官方网站</Text>
                <Text style={styles.contactValue}>www.kcard.com</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* 版权信息 */}
        <View style={styles.copyrightSection}>
          <Text style={styles.copyrightText}>© 2024 KCard团队</Text>
          <Text style={styles.copyrightSubtext}>让知识的获取与传播变得更高效、更便捷</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutUsScreen;

