import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const Counter = () => {
  // useState hook để quản lý state của số đếm
  const [count, setCount] = useState<number>(0);

  // Hàm xử lý tăng số đếm
  const handleIncrease = () => {
    setCount(count + 1);
  };

  // Hàm xử lý giảm số đếm
  const handleDecrease = () => {
    setCount(count - 1);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bài 3: Bộ Đếm Tăng Giảm (Counter)</Text>
      
      <View style={styles.counterContainer}>
        {/* Hiển thị số đếm */}
        <View style={styles.countDisplay}>
          <Text style={styles.countLabel}>Số đếm hiện tại:</Text>
          <Text style={styles.countValue}>{count}</Text>
        </View>

        {/* Buttons điều khiển */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.decreaseButton]} 
            onPress={handleDecrease}
          >
            <Text style={styles.buttonText}>➖ Giảm</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.increaseButton]} 
            onPress={handleIncrease}
          >
            <Text style={styles.buttonText}>➕ Tăng</Text>
          </TouchableOpacity>
        </View>

        {/* Thông tin trạng thái */}
        <View style={styles.statusContainer}>
          {count > 0 && (
            <Text style={styles.positiveStatus}>
              ✅ Số dương: {count}
            </Text>
          )}
          {count === 0 && (
            <Text style={styles.neutralStatus}>
              ⚖️ Trung tính: {count}
            </Text>
          )}
          {count < 0 && (
            <Text style={styles.negativeStatus}>
              ❌ Số âm: {count}
            </Text>
          )}
        </View>
      </View>

      {/* Ghi chú học tập */}
      <View style={styles.noteContainer}>
        <Text style={styles.noteTitle}>💡 Học về useState Hook:</Text>
        <Text style={styles.noteText}>
          • useState(0) khởi tạo state với giá trị ban đầu là 0
        </Text>
        <Text style={styles.noteText}>
          • setCount() cập nhật state và trigger re-render
        </Text>
        <Text style={styles.noteText}>
          • Mỗi lần state thay đổi, component sẽ render lại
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
    marginBottom: 30,
    marginHorizontal: 20,
    color: '#333',
  },
  counterContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  countDisplay: {
    alignItems: 'center',
    marginBottom: 30,
  },
  countLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  countValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    minWidth: 100,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  increaseButton: {
    backgroundColor: '#28a745',
  },
  decreaseButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  positiveStatus: {
    color: '#28a745',
    fontSize: 16,
    fontWeight: '600',
  },
  neutralStatus: {
    color: '#6c757d',
    fontSize: 16,
    fontWeight: '600',
  },
  negativeStatus: {
    color: '#dc3545',
    fontSize: 16,
    fontWeight: '600',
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

export default Counter;