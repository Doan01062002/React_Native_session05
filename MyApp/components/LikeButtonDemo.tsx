import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import LikeButton from './LikeButton';

const LikeButtonDemo = () => {
  const [likeCount, setLikeCount] = useState<number>(0);
  const [totalInteractions, setTotalInteractions] = useState<number>(0);

  const handleLikeChange = (isLiked: boolean) => {
    setTotalInteractions(prev => prev + 1);
    if (isLiked) {
      setLikeCount(prev => prev + 1);
    } else {
      setLikeCount(prev => prev - 1);
    }
  };

  const handleAdvancedLike = (isLiked: boolean) => {
    if (isLiked) {
      Alert.alert(
        '💝 Cảm ơn bạn!', 
        'Bạn đã thích nội dung này!',
        [{ text: 'OK', style: 'default' }]
      );
    }
    handleLikeChange(isLiked);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bài 4: Nút Tương tác người dùng</Text>
      
      {/* Thống kê */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{likeCount}</Text>
          <Text style={styles.statLabel}>Lượt thích</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{totalInteractions}</Text>
          <Text style={styles.statLabel}>Tương tác</Text>
        </View>
      </View>

      {/* Demo các size khác nhau */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Các kích thước khác nhau:</Text>
        
        <View style={styles.sizeDemo}>
          <View style={styles.sizeItem}>
            <Text style={styles.sizeLabel}>Small:</Text>
            <LikeButton 
              size="small" 
              onLikeChange={handleLikeChange}
            />
          </View>
          
          <View style={styles.sizeItem}>
            <Text style={styles.sizeLabel}>Medium:</Text>
            <LikeButton 
              size="medium" 
              onLikeChange={handleLikeChange}
            />
          </View>
          
          <View style={styles.sizeItem}>
            <Text style={styles.sizeLabel}>Large:</Text>
            <LikeButton 
              size="large" 
              onLikeChange={handleAdvancedLike}
            />
          </View>
        </View>
      </View>

      {/* Demo trong context thực tế */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📱 Trong ngữ cảnh thực tế:</Text>
        
        {/* Post Card */}
        <View style={styles.postCard}>
          <Text style={styles.postTitle}>🎨 Bài viết mẫu</Text>
          <Text style={styles.postContent}>
            Đây là một bài viết mẫu để demo cách sử dụng LikeButton trong thực tế. 
            Component này có thể được tái sử dụng ở nhiều nơi khác nhau trong app.
          </Text>
          <View style={styles.postActions}>
            <LikeButton 
              onLikeChange={handleLikeChange}
            />
          </View>
        </View>

        {/* Product Card */}
        <View style={styles.productCard}>
          <Text style={styles.productTitle}>🛍️ Sản phẩm yêu thích</Text>
          <Text style={styles.productPrice}>899.000 VNĐ</Text>
          <Text style={styles.productDescription}>
            React Native Complete Course - Học lập trình di động toàn diện
          </Text>
          <View style={styles.productActions}>
            <LikeButton 
              size="large"
              onLikeChange={handleAdvancedLike}
            />
          </View>
        </View>
      </View>

      {/* Ghi chú học tập */}
      <View style={styles.noteContainer}>
        <Text style={styles.noteTitle}>💡 Học về Boolean State & Conditional Styling:</Text>
        <Text style={styles.noteText}>
          • useState(false) khởi tạo state boolean với giá trị false
        </Text>
        <Text style={styles.noteText}>
          • !isLiked toggle giá trị boolean (true ↔ false)
        </Text>
        <Text style={styles.noteText}>
          • Conditional styling: isLiked ? styleA : styleB
        </Text>
        <Text style={styles.noteText}>
          • TouchableOpacity với activeOpacity cho UX tốt hơn
        </Text>
        <Text style={styles.noteText}>
          • Callback props để giao tiếp với component cha
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    marginHorizontal: 20,
    color: '#333',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007bff',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  sizeDemo: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  sizeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sizeLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  postCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  postContent: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
  },
  postActions: {
    alignItems: 'flex-start',
  },
  productCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  productPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 10,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    lineHeight: 20,
  },
  productActions: {
    alignItems: 'flex-start',
  },
  noteContainer: {
    backgroundColor: '#e3f2fd',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565c0',
    marginBottom: 10,
  },
  noteText: {
    fontSize: 14,
    color: '#1565c0',
    marginBottom: 5,
    paddingLeft: 10,
  },
});

export default LikeButtonDemo;