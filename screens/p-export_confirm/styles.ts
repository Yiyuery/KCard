

import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  
  // 顶部导航栏
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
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
  },
  
  // 滚动视图
  scrollView: {
    flex: 1,
  },
  
  // 消息提示
  successMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
  },
  
  errorMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EF4444',
    paddingHorizontal: 24,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
  },
  
  messageText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  
  // 预览区域
  previewSection: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  
  previewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  
  previewDeviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  previewDeviceText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  
  // 公众号文章样式
  wechatArticle: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  // 公众号头部
  wechatHeader: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    alignItems: 'center',
  },
  
  wechatHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  wechatAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  
  wechatInfo: {
    alignItems: 'flex-start',
  },
  
  wechatName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  
  wechatSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  
  // 文章内容
  wechatContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  
  articleTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    lineHeight: 30,
    marginBottom: 16,
  },
  
  wechatDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 24,
  },
  
  articleParagraph: {
    fontSize: 16,
    lineHeight: 28,
    color: '#4B5563',
    marginBottom: 16,
  },
  
  articleSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 24,
    marginBottom: 12,
  },
  
  articleList: {
    marginVertical: 16,
    paddingLeft: 8,
  },
  
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  
  listBullet: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#969FFF',
    marginRight: 12,
    marginTop: 6,
  },
  
  listText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 28,
    color: '#4B5563',
  },
  
  listBold: {
    fontWeight: '600',
    color: '#374151',
  },
  
  // 公众号底部
  wechatFooter: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'center',
  },
  
  wechatFooterContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  wechatFooterText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  
  wechatFooterSubtext: {
    fontSize: 12,
    color: '#6B7280',
  },
  
  // 操作按钮
  actionButtons: {
    marginHorizontal: 16,
    marginTop: 24,
    gap: 12,
  },
  
  primaryButton: {
    borderRadius: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#969FFF',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  
  primaryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  
  secondaryButtonText: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  
  buttonLoading: {
    opacity: 0.7,
  },
  
  spinningIcon: {
    // 这里可以添加旋转动画，但由于简化，暂时保持静态
  },
  
  // 提示信息
  tipsSection: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 24,
  },
  
  tipsContainer: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 16,
    padding: 16,
  },
  
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  
  tipsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E40AF',
    marginLeft: 12,
  },
  
  tipsList: {
    paddingLeft: 28,
  },
  
  tipsItem: {
    fontSize: 12,
    color: '#1E40AF',
    lineHeight: 18,
    marginBottom: 4,
  },
});

