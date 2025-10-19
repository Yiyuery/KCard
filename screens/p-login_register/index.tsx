

import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome6 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as WeChat from 'expo-wechat';
// import * as QQ from 'react-native-qq';
import styles from './styles';

interface LoginFormData {
  phone: string;
  password: string;
  code: string;
}

interface RegisterFormData {
  phone: string;
  code: string;
  password: string;
  confirmPassword: string;
}

type LoginMode = 'password' | 'code';
type TabType = 'login' | 'register';

const LoginRegisterScreen: React.FC = () => {
  const router = useRouter();
  
  // 标签状态
  const [activeTab, setActiveTab] = useState<TabType>('login');

  // 微信登录
  const loginWithWechat = async () => {
    try {
      await WeChat.registerApp('wx1234567890abcdef'); // 假数据
      const authResult = await WeChat.sendAuthRequest('snsapi_userinfo', 'wechat_login_state');
      console.log('WeChat auth result:', authResult);
      showToastMessage('微信登录成功');
    } catch (error) {
      console.error('WeChat login error:', error);
      showToastMessage('微信登录失败');
    }
  };

  // // QQ登录
  // const loginWithQQ = async () => {
  //   try {
  //     await QQ.registerApp('123456789'); // 假数据
  //     const authResult = await QQ.login();
  //     console.log('QQ auth result:', authResult);
  //     showToastMessage('QQ登录成功');
  //   } catch (error) {
  //     console.error('QQ login error:', error);
  //     showToastMessage('QQ登录失败');
  //   }
  // };
  
  // 登录方式状态
  const [loginMode, setLoginMode] = useState<LoginMode>('password');
  
  // 密码显示状态
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // 表单数据
  const [loginFormData, setLoginFormData] = useState<LoginFormData>({
    phone: '',
    password: '',
    code: '',
  });
  
  const [registerFormData, setRegisterFormData] = useState<RegisterFormData>({
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
  });
  
  // 验证码倒计时
  const [loginCodeCountdown, setLoginCodeCountdown] = useState(0);
  const [registerCodeCountdown, setRegisterCodeCountdown] = useState(0);
  
  // 加载状态
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  
  // Toast状态
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // 倒计时定时器引用
  const loginCodeTimerRef = useRef<number | null>(null);
  const registerCodeTimerRef = useRef<number | null>(null);

  // 工具函数
  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const startCountdown = (
    setCountdown: React.Dispatch<React.SetStateAction<number>>,
    timerRef: React.MutableRefObject<number | null>
  ) => {
    setCountdown(60);
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 事件处理函数
  const handleTabSwitch = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleLoginModeSwitch = (mode: LoginMode) => {
    setLoginMode(mode);
  };

  const handleLoginFormChange = (field: keyof LoginFormData, value: string) => {
    setLoginFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRegisterFormChange = (field: keyof RegisterFormData, value: string) => {
    setRegisterFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGetLoginCode = () => {
    if (!loginFormData.phone) {
      showToastMessage('请先输入手机号');
      return;
    }
    if (!validatePhone(loginFormData.phone)) {
      showToastMessage('请输入正确的手机号');
      return;
    }
    startCountdown(setLoginCodeCountdown, loginCodeTimerRef);
    showToastMessage('验证码已发送');
  };

  const handleGetRegisterCode = () => {
    if (!registerFormData.phone) {
      showToastMessage('请先输入手机号');
      return;
    }
    if (!validatePhone(registerFormData.phone)) {
      showToastMessage('请输入正确的手机号');
      return;
    }
    startCountdown(setRegisterCodeCountdown, registerCodeTimerRef);
    showToastMessage('验证码已发送');
  };

  const handleLoginSubmit = async () => {
    if (!loginFormData.phone) {
      showToastMessage('请输入手机号');
      return;
    }
    
    if (!validatePhone(loginFormData.phone)) {
      showToastMessage('请输入正确的手机号');
      return;
    }
    
    if (loginMode === 'code') {
      if (!loginFormData.code || loginFormData.code.length !== 6) {
        showToastMessage('请输入6位验证码');
        return;
      }
    } else {
      if (!loginFormData.password) {
        showToastMessage('请输入密码');
        return;
      }
      if (loginFormData.password.length < 6 || loginFormData.password.length > 20) {
        showToastMessage('密码长度应为6-20位');
        return;
      }
    }
    
    setIsLoginLoading(true);
    
    try {
      // 模拟登录请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      showToastMessage('登录成功');
      setTimeout(() => {
        router.replace('/p-question_input');
      }, 1000);
    } catch (error) {
      showToastMessage('登录失败，请重试');
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async () => {
    if (!registerFormData.phone) {
      showToastMessage('请输入手机号');
      return;
    }
    
    if (!validatePhone(registerFormData.phone)) {
      showToastMessage('请输入正确的手机号');
      return;
    }
    
    if (!registerFormData.code || registerFormData.code.length !== 6) {
      showToastMessage('请输入6位验证码');
      return;
    }
    
    if (!registerFormData.password) {
      showToastMessage('请输入密码');
      return;
    }
    
    if (registerFormData.password.length < 6 || registerFormData.password.length > 20) {
      showToastMessage('密码长度应为6-20位');
      return;
    }
    
    if (registerFormData.password !== registerFormData.confirmPassword) {
      showToastMessage('两次输入的密码不一致');
      return;
    }
    
    setIsRegisterLoading(true);
    
    try {
      // 模拟注册请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      showToastMessage('注册成功');
      setTimeout(() => {
        router.replace('/p-question_input');
      }, 1000);
    } catch (error) {
      showToastMessage('注册失败，请重试');
    } finally {
      setIsRegisterLoading(false);
    }
  };

  const handleForgotPassword = () => {
    showToastMessage('忘记密码功能开发中');
  };

  const handleWechatLogin = () => {
    // showToastMessage('微信登录功能开发中');
    loginWithWechat();
  };

  const handleQQLogin = () => {
    showToastMessage('QQ登录功能开发中');
  };

  const renderLogoSection = () => (
    <View style={styles.logoSection}>
      <LinearGradient
        colors={['#969FFF', '#5147FF']}
        style={styles.logoContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <FontAwesome6 name="brain" size={24} color="#FFFFFF" />
      </LinearGradient>
      <Text style={styles.appTitle}>KCard</Text>
      <Text style={styles.appSubtitle}>AI智能知识卡片生成器</Text>
    </View>
  );

  const renderTabSwitcher = () => (
    <View style={styles.tabSwitcher}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'login' ? styles.tabButtonActive : styles.tabButtonInactive,
        ]}
        onPress={() => handleTabSwitch('login')}
      >
        <Text
          style={[
            styles.tabButtonText,
            activeTab === 'login' ? styles.tabButtonTextActive : styles.tabButtonTextInactive,
          ]}
        >
          登录
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'register' ? styles.tabButtonActive : styles.tabButtonInactive,
        ]}
        onPress={() => handleTabSwitch('register')}
      >
        <Text
          style={[
            styles.tabButtonText,
            activeTab === 'register' ? styles.tabButtonTextActive : styles.tabButtonTextInactive,
          ]}
        >
          注册
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderLoginModeSwitcher = () => (
    <View style={styles.loginModeSwitcher}>
      <TouchableOpacity
        style={[
          styles.loginModeButton,
          loginMode === 'password' ? styles.loginModeButtonActive : styles.loginModeButtonInactive,
        ]}
        onPress={() => handleLoginModeSwitch('password')}
      >
        <Text
          style={[
            styles.loginModeButtonText,
            loginMode === 'password' ? styles.loginModeButtonTextActive : styles.loginModeButtonTextInactive,
          ]}
        >
          密码登录
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.loginModeButton,
          loginMode === 'code' ? styles.loginModeButtonActive : styles.loginModeButtonInactive,
        ]}
        onPress={() => handleLoginModeSwitch('code')}
      >
        <Text
          style={[
            styles.loginModeButtonText,
            loginMode === 'code' ? styles.loginModeButtonTextActive : styles.loginModeButtonTextInactive,
          ]}
        >
          验证码登录
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderPasswordInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    showPassword: boolean,
    onTogglePassword: () => void,
    iconName: string = 'lock'
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <FontAwesome6 name={iconName} size={16} color="#6B7280" style={styles.inputIcon} />
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#6B7280"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity
          style={styles.passwordToggleButton}
          onPress={onTogglePassword}
        >
          <FontAwesome6
            name={showPassword ? 'eye-slash' : 'eye'}
            size={16}
            color="#6B7280"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderCodeInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    countdown: number,
    onGetCode: () => void,
    iconName: string = 'shield-halved'
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.codeInputWrapper}>
        <View style={styles.codeInputContainer}>
          <FontAwesome6 name={iconName} size={16} color="#6B7280" style={styles.inputIcon} />
          <TextInput
            style={styles.textInput}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#6B7280"
            keyboardType="numeric"
            maxLength={6}
          />
        </View>
        <TouchableOpacity
          style={[styles.codeButton, countdown > 0 && styles.codeButtonDisabled]}
          onPress={onGetCode}
          disabled={countdown > 0}
        >
          <Text style={[styles.codeButtonText, countdown > 0 && styles.codeButtonTextDisabled]}>
            {countdown > 0 ? `${countdown}秒后重发` : '获取验证码'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderLoginForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>手机号</Text>
        <View style={styles.inputWrapper}>
          <FontAwesome6 name="mobile-screen" size={16} color="#6B7280" style={styles.inputIcon} />
          <TextInput
            style={styles.textInput}
            value={loginFormData.phone}
            onChangeText={(text) => handleLoginFormChange('phone', text)}
            placeholder="请输入手机号"
            placeholderTextColor="#6B7280"
            keyboardType="phone-pad"
            maxLength={11}
          />
        </View>
      </View>

      {renderLoginModeSwitcher()}

      {loginMode === 'password' ? (
        renderPasswordInput(
          '密码',
          loginFormData.password,
          (text) => handleLoginFormChange('password', text),
          '请输入密码',
          showLoginPassword,
          () => setShowLoginPassword(!showLoginPassword)
        )
      ) : (
        renderCodeInput(
          '验证码',
          loginFormData.code,
          (text) => handleLoginFormChange('code', text),
          '请输入验证码',
          loginCodeCountdown,
          handleGetLoginCode
        )
      )}

      {loginMode === 'password' && (
        <View style={styles.forgotPasswordContainer}>
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={styles.forgotPasswordText}>忘记密码？</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        style={[styles.submitButton, isLoginLoading && styles.submitButtonDisabled]}
        onPress={handleLoginSubmit}
        disabled={isLoginLoading}
      >
        <LinearGradient
          colors={['#969FFF', '#5147FF']}
          style={styles.submitButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.submitButtonText}>
            {isLoginLoading ? '登录中...' : '登录'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderRegisterForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>手机号</Text>
        <View style={styles.inputWrapper}>
          <FontAwesome6 name="mobile-screen" size={16} color="#6B7280" style={styles.inputIcon} />
          <TextInput
            style={styles.textInput}
            value={registerFormData.phone}
            onChangeText={(text) => handleRegisterFormChange('phone', text)}
            placeholder="请输入手机号"
            placeholderTextColor="#6B7280"
            keyboardType="phone-pad"
            maxLength={11}
          />
        </View>
      </View>

      {renderCodeInput(
        '验证码',
        registerFormData.code,
        (text) => handleRegisterFormChange('code', text),
        '请输入验证码',
        registerCodeCountdown,
        handleGetRegisterCode
      )}

      {renderPasswordInput(
        '密码',
        registerFormData.password,
        (text) => handleRegisterFormChange('password', text),
        '请设置密码（6-20位）',
        showRegisterPassword,
        () => setShowRegisterPassword(!showRegisterPassword)
      )}

      {renderPasswordInput(
        '确认密码',
        registerFormData.confirmPassword,
        (text) => handleRegisterFormChange('confirmPassword', text),
        '请再次输入密码',
        showConfirmPassword,
        () => setShowConfirmPassword(!showConfirmPassword)
      )}

      <TouchableOpacity
        style={[styles.submitButton, isRegisterLoading && styles.submitButtonDisabled]}
        onPress={handleRegisterSubmit}
        disabled={isRegisterLoading}
      >
        <LinearGradient
          colors={['#969FFF', '#5147FF']}
          style={styles.submitButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.submitButtonText}>
            {isRegisterLoading ? '注册中...' : '注册'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderSocialLogin = () => (
    <View style={styles.socialLoginSection}>
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>或</Text>
        <View style={styles.dividerLine} />
      </View>

      <TouchableOpacity style={styles.wechatButton} onPress={handleWechatLogin}>
        <FontAwesome6 name="weixin" size={20} color="#FFFFFF" style={styles.socialIcon} />
        <Text style={styles.socialButtonText}>微信登录</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.qqButton} onPress={handleQQLogin}>
        <FontAwesome6 name="qq" size={20} color="#FFFFFF" style={styles.socialIcon} />
        <Text style={styles.socialButtonText}>QQ登录</Text>
      </TouchableOpacity>
    </View>
  );

  const renderToast = () => {
    if (!showToast) return null;
    
    return (
      <View style={styles.toastContainer}>
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      </View>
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
          {renderLogoSection()}
          
          <View style={styles.formSection}>
            {renderTabSwitcher()}
            
            {activeTab === 'login' ? renderLoginForm() : renderRegisterForm()}
            
            {renderSocialLogin()}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      
      {renderToast()}
    </SafeAreaView>
  );
};

export default LoginRegisterScreen;

