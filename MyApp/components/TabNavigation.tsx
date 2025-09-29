import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import BusinessCard from './BusinessCard';
import BusinessCardDemo from './BusinessCardDemo';
import Counter from './Counter';
import LikeButtonDemo from './LikeButtonDemo';
import LoginForm from './LoginForm';
import Calculator from './Calculator';
import TrafficLight from './TrafficLight';
import ColorPicker from './ColorPicker';
import ParentTodo from './parentTodo';

type TabType = 'businessCard' | 'businessCardDemo' | 'counter' | 'likeButton' | 'loginForm' | 'calculator' | 'trafficLight' | 'colorPicker' | 'todoList';

const TabNavigation = () => {
  const [activeTab, setActiveTab] = useState<TabType>('businessCard');

  const renderContent = () => {
    switch (activeTab) {
      case 'businessCard':
        return (
          <BusinessCard
            avatarUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
            name="Nguyễn Văn A"
            jobTitle="Lập trình viên React Native"
            email="nguyenvana@example.com"
            phone="+84 123 456 789"
          />
        );
      case 'businessCardDemo':
        return <BusinessCardDemo />;
      case 'counter':
        return <Counter />;
      case 'likeButton':
        return <LikeButtonDemo />;
      case 'loginForm':
        return <LoginForm />;
      case 'calculator':
        return <Calculator />;
      case 'trafficLight':
        return <TrafficLight />;
      case 'colorPicker':
        return <ColorPicker />;
      case 'todoList':
        return <ParentTodo />;
      default:
        return (
          <BusinessCard
            avatarUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
            name="Nguyễn Văn A"
            jobTitle="Lập trình viên React Native"
            email="nguyenvana@example.com"
            phone="+84 123 456 789"
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Tab Header */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.tabContainer}
        contentContainerStyle={styles.tabContentContainer}
      >
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'businessCard' && styles.activeTab
          ]}
          onPress={() => setActiveTab('businessCard')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'businessCard' && styles.activeTabText
          ]}>
            📇 Bài 1
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'businessCardDemo' && styles.activeTab
          ]}
          onPress={() => setActiveTab('businessCardDemo')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'businessCardDemo' && styles.activeTabText
          ]}>
            🔄 Bài 2
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'counter' && styles.activeTab
          ]}
          onPress={() => setActiveTab('counter')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'counter' && styles.activeTabText
          ]}>
            🔢 Bài 3
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'likeButton' && styles.activeTab
          ]}
          onPress={() => setActiveTab('likeButton')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'likeButton' && styles.activeTabText
          ]}>
            ❤️ Bài 4
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'loginForm' && styles.activeTab
          ]}
          onPress={() => setActiveTab('loginForm')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'loginForm' && styles.activeTabText
          ]}>
            🔐 Bài 5
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'calculator' && styles.activeTab
          ]}
          onPress={() => setActiveTab('calculator')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'calculator' && styles.activeTabText
          ]}>
            🧮 Bài 8
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'trafficLight' && styles.activeTab
          ]}
          onPress={() => setActiveTab('trafficLight')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'trafficLight' && styles.activeTabText
          ]}>
            🚦 Bài 9
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'colorPicker' && styles.activeTab
          ]}
          onPress={() => setActiveTab('colorPicker')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'colorPicker' && styles.activeTabText
          ]}>
            🎨 Bài 10
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tabButton, 
            activeTab === 'todoList' && styles.activeTab
          ]}
          onPress={() => setActiveTab('todoList')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'todoList' && styles.activeTabText
          ]}>
            ✅ Bài 6+7
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Tab Content */}
      <View style={styles.contentContainer}>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  tabContainer: {
    backgroundColor: '#ffffff',
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  tabContentContainer: {
    paddingHorizontal: 20,
  },
  tabButton: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    minWidth: 100,
  },
  activeTab: {
    borderBottomColor: '#007bff',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#007bff',
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
  },
});

export default TabNavigation;