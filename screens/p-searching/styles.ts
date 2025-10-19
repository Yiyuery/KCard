

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  
  // 顶部导航栏
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  
  headerPlaceholder: {
    width: 40,
    height: 40,
  },
  
  // 滚动视图
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  
  // 主加载区域
  mainLoadingArea: {
    alignItems: 'center',
    marginBottom: 48,
  },
  
  spinnerContainer: {
    width: 80,
    height: 80,
    marginBottom: 24,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  spinner: {
    width: 80,
    height: 80,
    borderWidth: 4,
    borderColor: 'rgba(150, 159, 255, 0.2)',
    borderTopColor: '#969FFF',
    borderRadius: 40,
    position: 'absolute',
  },
  
  searchIconContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  mainTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  
  mainDescription: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  
  // 进度条区域
  progressArea: {
    width: '100%',
    maxWidth: 320,
    marginBottom: 32,
  },
  
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  progressText: {
    fontSize: 14,
    color: '#6B7280',
  },
  
  progressPercentage: {
    fontSize: 14,
    fontWeight: '500',
    color: '#969FFF',
  },
  
  progressBarContainer: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  
  progressBar: {
    height: '100%',
    backgroundColor: '#969FFF',
    borderRadius: 4,
  },
  
  // 步骤指示器
  stepsContainer: {
    width: '100%',
    maxWidth: 384,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 48,
  },
  
  stepWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  
  stepCircleActive: {
    backgroundColor: '#969FFF',
  },
  
  stepCircleCompleted: {
    backgroundColor: '#10B981',
  },
  
  stepText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  
  stepLineContainer: {
    flex: 1,
    height: 2,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 8,
  },
  
  stepLine: {
    height: '100%',
    backgroundColor: '#969FFF',
  },
  
  // 额外信息区域
  infoArea: {
    width: '100%',
    maxWidth: 320,
  },
  
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  
  infoIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(150, 159, 255, 0.1)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  
  estimatedTime: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  
  infoDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 16,
  },
  
  // 底部提示区域
  bottomTip: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  
  bottomTipText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
    textAlign: 'center',
  },
});

