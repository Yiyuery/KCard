

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, Alert, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

const SettingsScreen = () => {
  const router = useRouter();
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [isCacheToastVisible, setIsCacheToastVisible] = useState(false);
  const [isClearingCache, setIsClearingCache] = useState(false);

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleEditProfile = () => {
    Alert.alert('提示', '个人资料编辑功能正在开发中');
  };

  const handleChangePassword = () => {
    Alert.alert('提示', '修改密码功能正在开发中');
  };

  const handleBindPhone = () => {
    Alert.alert('提示', '手机号绑定功能正在开发中');
  };

  const handleNotificationSettings = () => {
    Alert.alert('提示', '通知设置功能正在开发中');
  };

  const handleClearCache = async () => {
    setIsClearingCache(true);
    
    // 模拟清除缓存操作
    setTimeout(() => {
      setIsClearingCache(false);
      setIsCacheToastVisible(true);
      
      // 2秒后隐藏提示
      setTimeout(() => {
        setIsCacheToastVisible(false);
      }, 2000);
    }, 1000);
  };

  const handleAboutUs = () => {
    router.push('/p-about_us');
  };

  const handleLogoutPress = () => {
    setIsLogoutModalVisible(true);
  };

  const handleCancelLogout = () => {
    setIsLogoutModalVisible(false);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalVisible(false);
    router.replace('/p-login_register');
  };

  const renderSettingItem = (
    icon: string,
    iconColor: string,
    iconBgColor: string,
    title: string,
    subtitle: string,
    onPress: () => void,
    showBorder: boolean = false
  ) => (
    <TouchableOpacity
      style={[styles.settingItem, showBorder && styles.settingItemBorder]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.settingItemContent}>
        <View style={[styles.settingItemIcon, { backgroundColor: iconBgColor }]}>
          <FontAwesome6 name={icon} size={16} color={iconColor} />
        </View>
        <View style={styles.settingItemText}>
          <Text style={styles.settingItemTitle}>{title}</Text>
          <Text style={styles.settingItemSubtitle}>{subtitle}</Text>
        </View>
      </View>
      <FontAwesome6 name="chevron-right" size={14} color="#9CA3AF" />
    </TouchableOpacity>
  );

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
        <Text style={styles.headerTitle}>个人设置</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 用户信息区域 */}
        <View style={styles.userInfoSection}>
          <View style={styles.userInfoContent}>
            <View style={styles.userAvatar}>
              <FontAwesome6 name="user" size={24} color="#FFFFFF" />
            </View>
            <View style={styles.userInfoText}>
              <Text style={styles.userNickname}>智汇用户</Text>
              <Text style={styles.userPhone}>138****8888</Text>
            </View>
            <TouchableOpacity
              style={styles.editProfileButton}
              onPress={handleEditProfile}
              activeOpacity={0.7}
            >
              <FontAwesome6 name="pen" size={14} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 设置项列表 */}
        <View style={styles.settingsListSection}>
          {/* 账户安全 */}
          <View style={styles.settingsGroup}>
            <View style={styles.settingsGroupHeader}>
              <Text style={styles.settingsGroupTitle}>账户安全</Text>
            </View>
            {renderSettingItem(
              'lock',
              '#2563EB',
              '#DBEAFE',
              '修改密码',
              '定期更换密码，保护账户安全',
              handleChangePassword
            )}
            {renderSettingItem(
              'mobile-screen',
              '#059669',
              '#D1FAE5',
              '绑定手机号',
              '已绑定 138****8888',
              handleBindPhone,
              true
            )}
          </View>

          {/* 应用设置 */}
          <View style={styles.settingsGroup}>
            <View style={styles.settingsGroupHeader}>
              <Text style={styles.settingsGroupTitle}>应用设置</Text>
            </View>
            {renderSettingItem(
              'bell',
              '#EA580C',
              '#FED7AA',
              '通知设置',
              '管理推送通知',
              handleNotificationSettings
            )}
            {renderSettingItem(
              'broom',
              '#7C3AED',
              '#EDE9FE',
              '清除缓存',
              isClearingCache ? '正在清除...' : '清理应用缓存，释放存储空间',
              handleClearCache,
              true
            )}
          </View>

          {/* 关于 */}
          <View style={styles.settingsGroup}>
            <View style={styles.settingsGroupHeader}>
              <Text style={styles.settingsGroupTitle}>关于</Text>
            </View>
            {renderSettingItem(
              'circle-info',
              '#4F46E5',
              '#E0E7FF',
              '关于我们',
              '版本信息、隐私政策、用户协议',
              handleAboutUs
            )}
          </View>

          {/* 退出登录 */}
          <View style={styles.logoutSection}>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogoutPress}
              activeOpacity={0.8}
            >
              <FontAwesome6 name="right-from-bracket" size={16} color="#FFFFFF" />
              <Text style={styles.logoutButtonText}>退出登录</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* 退出登录确认弹窗 */}
      <Modal
        visible={isLogoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelLogout}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIconContainer}>
              <FontAwesome6 name="right-from-bracket" size={24} color="#EF4444" />
            </View>
            <Text style={styles.modalTitle}>确认退出登录</Text>
            <Text style={styles.modalSubtitle}>退出后需要重新登录才能使用完整功能</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={handleCancelLogout}
                activeOpacity={0.7}
              >
                <Text style={styles.modalCancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirmButton}
                onPress={handleConfirmLogout}
                activeOpacity={0.7}
              >
                <Text style={styles.modalConfirmButtonText}>退出登录</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 清除缓存成功提示 */}
      {isCacheToastVisible && (
        <View style={styles.toastContainer}>
          <View style={styles.toast}>
            <FontAwesome6 name="circle-check" size={16} color="#FFFFFF" />
            <Text style={styles.toastText}>缓存已清除</Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default SettingsScreen;

