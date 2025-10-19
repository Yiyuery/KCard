

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import styles from './styles';

interface CreateCollectionModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, description: string) => void;
}

const CreateCollectionModal: React.FC<CreateCollectionModalProps> = ({
  visible,
  onClose,
  onCreate,
}) => {
  const [collectionName, setCollectionName] = useState('');
  const [collectionDescription, setCollectionDescription] = useState('');
  const nameInputRef = useRef<TextInput>(null);

  // 当弹窗显示时聚焦输入框
  useEffect(() => {
    if (visible) {
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 100);
    }
  }, [visible]);

  // 处理确认创建
  const handleConfirmCreate = () => {
    const trimmedName = collectionName.trim();
    
    if (!trimmedName) {
      return;
    }
    
    onCreate(trimmedName, collectionDescription.trim());
    setCollectionName('');
    setCollectionDescription('');
  };

  // 处理取消
  const handleCancel = () => {
    setCollectionName('');
    setCollectionDescription('');
    onClose();
  };

  // 处理背景点击
  const handleBackgroundPress = () => {
    handleCancel();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleCancel}
    >
      <TouchableWithoutFeedback onPress={handleBackgroundPress}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.keyboardAvoidingView}
            >
              <View style={styles.modalContainer}>
                {/* 标题 */}
                <View style={styles.titleContainer}>
                  <Text style={styles.modalTitle}>创建新卡集</Text>
                </View>

                {/* 表单内容 */}
                <View style={styles.formContainer}>
                  {/* 卡集名称 */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>卡集名称</Text>
                    <TextInput
                      ref={nameInputRef}
                      style={styles.textInput}
                      placeholder="请输入卡集名称"
                      placeholderTextColor="#9CA3AF"
                      value={collectionName}
                      onChangeText={setCollectionName}
                      returnKeyType="next"
                      onSubmitEditing={() => {
                        // 可以聚焦到描述输入框
                      }}
                    />
                  </View>

                  {/* 卡集描述 */}
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>卡集描述（可选）</Text>
                    <TextInput
                      style={[styles.textInput, styles.textArea]}
                      placeholder="请输入卡集描述"
                      placeholderTextColor="#9CA3AF"
                      value={collectionDescription}
                      onChangeText={setCollectionDescription}
                      multiline={true}
                      numberOfLines={3}
                      textAlignVertical="top"
                    />
                  </View>

                  {/* 按钮组 */}
                  <View style={styles.buttonGroup}>
                    <TouchableOpacity
                      style={styles.cancelButton}
                      onPress={handleCancel}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.cancelButtonText}>取消</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[
                        styles.confirmButton,
                        !collectionName.trim() && styles.confirmButtonDisabled
                      ]}
                      onPress={handleConfirmCreate}
                      activeOpacity={0.7}
                      disabled={!collectionName.trim()}
                    >
                      <Text style={styles.confirmButtonText}>创建</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CreateCollectionModal;

