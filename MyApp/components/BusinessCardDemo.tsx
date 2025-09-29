import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BusinessCard from './BusinessCard';

const BusinessCardDemo = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bài 2: Tái Sử Dụng Component Với Props</Text>
      
      {/* BusinessCard 1 */}
      <BusinessCard
        avatarUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        name="Nguyễn Văn An"
        jobTitle="Senior React Native Developer"
        email="nguyenvanan@tech.vn"
        phone="+84 901 234 567"
      />
      
      {/* BusinessCard 2 */}
      <BusinessCard
        avatarUrl="https://images.unsplash.com/photo-1494790108755-2616b19d0e3a?w=150&h=150&fit=crop&crop=face"
        name="Trần Thị Bình"
        jobTitle="UI/UX Designer"
        email="tranthibinh@design.vn"
        phone="+84 902 345 678"
      />
      
      {/* BusinessCard 3 */}
      <BusinessCard
        avatarUrl="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
        name="Lê Minh Cường"
        jobTitle="Full-Stack Developer"
        email="leminhcuong@fullstack.io"
        phone="+84 903 456 789"
      />
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 Các BusinessCard trên đều sử dụng cùng 1 component nhưng với props khác nhau!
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
  footer: {
    backgroundColor: '#e3f2fd',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  footerText: {
    fontSize: 14,
    color: '#1565c0',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default BusinessCardDemo;