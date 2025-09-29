import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

interface BusinessCardProps {
  avatarUrl: string;
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ 
  avatarUrl, 
  name, 
  jobTitle, 
  email, 
  phone 
}) => {
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.card}>
        {/* Avatar Image */}
        <Image 
          source={{ uri: avatarUrl }}
          style={styles.avatar}
        />
        
        {/* Name */}
        <Text style={styles.name}>{name}</Text>
        
        {/* Job Title */}
        <Text style={styles.jobTitle}>{jobTitle}</Text>
        
        {/* Contact Info */}
        <Text style={styles.contact}>📧 {email}</Text>
        <Text style={styles.contact}>📱 {phone}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingVertical: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 25,
    margin: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5, // For Android shadow
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // Makes image circular
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#007bff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  jobTitle: {
    fontSize: 16,
    color: '#007bff',
    marginBottom: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  contact: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    textAlign: 'center',
  },
});

export default BusinessCard;