import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  StyleSheet, 
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

const LoginForm = () => {
  // useState để quản lý state của form
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);

  // Hàm xử lý khi người dùng nhấn đăng nhập
  const handleLogin = () => {
    // Kiểm tra validation cơ bản
    if (!email.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập email!');
      return;
    }
    
    if (!password.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập mật khẩu!');
      return;
    }

    // Hiển thị thông tin đăng nhập
    Alert.alert(
      'Thông tin đăng nhập',
      `Email: ${email}\nMật khẩu: ${password}`,
      [
        { text: 'OK', style: 'default' },
        { 
          text: 'Đăng nhập', 
          style: 'default',
          onPress: () => {
            Alert.alert('Thành công', '🎉 Đăng nhập thành công!');
            // Reset form
            setEmail('');
            setPassword('');
          }
        }
      ]
    );
  };

  // Hàm toggle hiển thị/ẩn mật khẩu
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  // Hàm reset form
  const handleReset = () => {
    Alert.alert(
      'Xác nhận',
      'Bạn có muốn xóa tất cả thông tin đã nhập?',
      [
        { text: 'Hủy', style: 'cancel' },
        { 
          text: 'Xóa', 
          style: 'destructive',
          onPress: () => {
            setEmail('');
            setPassword('');
          }
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Bài 5: Form Đăng Nhập Đơn Giản</Text>
        
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>🔐 Đăng Nhập</Text>
          
          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>📧 Email:</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Nhập email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>🔒 Mật khẩu:</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.textInput, styles.passwordInput]}
                placeholder="Nhập mật khẩu"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!isPasswordVisible}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity 
                style={styles.eyeButton}
                onPress={togglePasswordVisibility}
              >
                <Text style={styles.eyeText}>
                  {isPasswordVisible ? '🙈' : '👁️'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Form Actions */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.loginButton} 
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>🚀 Đăng Nhập</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.resetButton} 
              onPress={handleReset}
            >
              <Text style={styles.resetButtonText}>🔄 Xóa Form</Text>
            </TouchableOpacity>
          </View>

          {/* Form Status */}
          <View style={styles.statusContainer}>
            <Text style={styles.statusTitle}>📊 Trạng thái Form:</Text>
            <Text style={styles.statusText}>
              Email: {email ? '✅ Đã nhập' : '❌ Chưa nhập'}
            </Text>
            <Text style={styles.statusText}>
              Password: {password ? '✅ Đã nhập' : '❌ Chưa nhập'}
            </Text>
            <Text style={styles.statusText}>
              Trạng thái: {email && password ? '🟢 Sẵn sàng' : '🟡 Chưa đầy đủ'}
            </Text>
          </View>
        </View>

        {/* Demo Accounts */}
        <View style={styles.demoContainer}>
          <Text style={styles.demoTitle}>🎭 Tài khoản demo:</Text>
          <TouchableOpacity 
            style={styles.demoAccount}
            onPress={() => {
              setEmail('admin@example.com');
              setPassword('123456');
            }}
          >
            <Text style={styles.demoText}>👨‍💼 Admin: admin@example.com / 123456</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.demoAccount}
            onPress={() => {
              setEmail('user@example.com');
              setPassword('password');
            }}
          >
            <Text style={styles.demoText}>👤 User: user@example.com / password</Text>
          </TouchableOpacity>
        </View>

        {/* Learning Notes */}
        <View style={styles.noteContainer}>
          <Text style={styles.noteTitle}>💡 Học về Form & TextInput:</Text>
          <Text style={styles.noteText}>
            • TextInput với onChangeText để cập nhật state
          </Text>
          <Text style={styles.noteText}>
            • secureTextEntry=true để ẩn mật khẩu
          </Text>
          <Text style={styles.noteText}>
            • keyboardType="email-address" cho email input
          </Text>
          <Text style={styles.noteText}>
            • Form validation trước khi submit
          </Text>
          <Text style={styles.noteText}>
            • KeyboardAvoidingView để tránh che keyboard
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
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
  formContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  textInput: {
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color: '#333',
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeButton: {
    position: 'absolute',
    right: 15,
    top: 12,
    padding: 5,
  },
  eyeText: {
    fontSize: 18,
  },
  buttonContainer: {
    marginTop: 10,
    gap: 15,
  },
  loginButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 10,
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
  loginButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  statusContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  statusText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  demoContainer: {
    backgroundColor: '#fff3cd',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#856404',
  },
  demoAccount: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f1c40f',
  },
  demoText: {
    fontSize: 14,
    color: '#856404',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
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

export default LoginForm;