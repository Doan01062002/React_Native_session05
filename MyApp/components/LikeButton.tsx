import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface LikeButtonProps {
  size?: 'small' | 'medium' | 'large';
  onLikeChange?: (isLiked: boolean) => void;
}

const LikeButton: React.FC<LikeButtonProps> = ({ 
  size = 'medium',
  onLikeChange 
}) => {
  // useState hook để quản lý trạng thái thích/chưa thích
  const [isLiked, setIsLiked] = useState<boolean>(false);

  // Hàm xử lý toggle trạng thái
  const handleToggleLike = () => {
    const newLikeState = !isLiked;
    setIsLiked(newLikeState);
    
    // Callback để thông báo cho component cha
    if (onLikeChange) {
      onLikeChange(newLikeState);
    }
  };

  // Lấy styles dựa trên size
  const getButtonStyle = () => {
    const baseStyle = [
      styles.button,
      isLiked ? styles.likedButton : styles.unlikedButton
    ];
    
    switch (size) {
      case 'small':
        return [...baseStyle, styles.smallButton];
      case 'large':
        return [...baseStyle, styles.largeButton];
      default:
        return baseStyle;
    }
  };

  const getTextStyle = () => {
    const baseStyle = [
      styles.buttonText,
      isLiked ? styles.likedText : styles.unlikedText
    ];
    
    switch (size) {
      case 'small':
        return [...baseStyle, styles.smallText];
      case 'large':
        return [...baseStyle, styles.largeText];
      default:
        return baseStyle;
    }
  };

  return (
    <TouchableOpacity 
      style={getButtonStyle()}
      onPress={handleToggleLike}
      activeOpacity={0.8}
    >
      <Text style={getTextStyle()}>
        {isLiked ? '❤️ Đã thích' : '🤍 Thích'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  unlikedButton: {
    backgroundColor: '#f8f9fa',
    borderColor: '#6c757d',
  },
  likedButton: {
    backgroundColor: '#007bff',
    borderColor: '#0056b3',
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  unlikedText: {
    color: '#6c757d',
  },
  likedText: {
    color: '#ffffff',
  },
  // Size variations
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  smallText: {
    fontSize: 14,
  },
  largeButton: {
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  largeText: {
    fontSize: 18,
  },
});

export default LikeButton;