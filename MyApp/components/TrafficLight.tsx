import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Alert,
  Animated
} from 'react-native';

type LightColor = 'red' | 'yellow' | 'green';

interface TrafficLightState {
  currentLight: LightColor;
  isAutoMode: boolean;
  timeRemaining: number;
}

const TrafficLight = () => {
  const [state, setState] = useState<TrafficLightState>({
    currentLight: 'green',
    isAutoMode: false,
    timeRemaining: 0,
  });

  const [cycleCount, setCycleCount] = useState<number>(0);
  const [fadeAnim] = useState(new Animated.Value(1));

  // Cấu hình thời gian cho mỗi đèn (giây)
  const lightDurations = {
    red: 10,
    yellow: 3,
    green: 8,
  };

  // Hàm lấy màu đèn dựa trên trạng thái
  const getLightStyle = (lightColor: LightColor, isActive: boolean) => {
    const baseColors = {
      red: '#ff4444',
      yellow: '#ffdd44',
      green: '#44ff44',
    };

    return {
      ...styles.light,
      backgroundColor: baseColors[lightColor],
      opacity: isActive ? 1 : 0.2,
      shadowOpacity: isActive ? 0.6 : 0.1,
      shadowColor: baseColors[lightColor],
    };
  };

  // Hàm chuyển đèn thủ công
  const switchLight = () => {
    const nextLight = getNextLight(state.currentLight);
    
    // Animation khi chuyển đèn
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 150,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start();

    setState(prev => ({
      ...prev,
      currentLight: nextLight,
      timeRemaining: state.isAutoMode ? lightDurations[nextLight] : 0,
    }));

    setCycleCount(prev => prev + 1);
  };

  // Hàm lấy đèn tiếp theo trong chu trình
  const getNextLight = (current: LightColor): LightColor => {
    const cycle: LightColor[] = ['green', 'yellow', 'red'];
    const currentIndex = cycle.indexOf(current);
    return cycle[(currentIndex + 1) % cycle.length];
  };

  // Hàm bật/tắt chế độ tự động
  const toggleAutoMode = () => {
    if (state.isAutoMode) {
      // Tắt chế độ tự động
      setState(prev => ({
        ...prev,
        isAutoMode: false,
        timeRemaining: 0,
      }));
      Alert.alert('Chế độ tự động', '⏹️ Đã tắt chế độ tự động');
    } else {
      // Bật chế độ tự động
      setState(prev => ({
        ...prev,
        isAutoMode: true,
        timeRemaining: lightDurations[prev.currentLight],
      }));
      Alert.alert('Chế độ tự động', '▶️ Đã bật chế độ tự động');
    }
  };

  // useEffect cho chế độ tự động
  useEffect(() => {
    if (!state.isAutoMode || state.timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setState(prev => {
        if (prev.timeRemaining <= 1) {
          // Chuyển sang đèn tiếp theo
          const nextLight = getNextLight(prev.currentLight);
          setCycleCount(count => count + 1);
          
          return {
            ...prev,
            currentLight: nextLight,
            timeRemaining: lightDurations[nextLight],
          };
        } else {
          // Giảm thời gian còn lại
          return {
            ...prev,
            timeRemaining: prev.timeRemaining - 1,
          };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isAutoMode, state.timeRemaining]);

  // Hàm reset đèn giao thông
  const resetTrafficLight = () => {
    Alert.alert(
      'Reset Đèn Giao Thông',
      'Bạn có muốn reset về trạng thái ban đầu?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setState({
              currentLight: 'green',
              isAutoMode: false,
              timeRemaining: 0,
            });
            setCycleCount(0);
            Alert.alert('Reset', '🔄 Đèn giao thông đã được reset!');
          },
        },
      ]
    );
  };

  // Hàm lấy text mô tả cho từng đèn
  const getLightDescription = (light: LightColor) => {
    const descriptions = {
      red: '🛑 DỪNG LẠI',
      yellow: '⚠️ CHUẨN BỊ',
      green: '✅ ĐI',
    };
    return descriptions[light];
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bài 9: Mô Phỏng Đèn Giao Thông</Text>
      
      <View style={styles.trafficLightContainer}>
        {/* Đèn Giao Thông */}
        <Animated.View style={[styles.lightPost, { opacity: fadeAnim }]}>
          <View style={styles.lightBox}>
            {/* Đèn Đỏ */}
            <View 
              style={getLightStyle('red', state.currentLight === 'red')}
            />
            
            {/* Đèn Vàng */}
            <View 
              style={getLightStyle('yellow', state.currentLight === 'yellow')}
            />
            
            {/* Đèn Xanh */}
            <View 
              style={getLightStyle('green', state.currentLight === 'green')}
            />
          </View>
        </Animated.View>

        {/* Thông Tin Trạng Thái */}
        <View style={styles.statusContainer}>
          <Text style={styles.currentStatusTitle}>
            Trạng thái hiện tại:
          </Text>
          <Text style={[styles.currentStatus, { color: state.currentLight === 'red' ? '#ff4444' : state.currentLight === 'yellow' ? '#ffaa00' : '#44aa44' }]}>
            {getLightDescription(state.currentLight)}
          </Text>
          
          {state.isAutoMode && (
            <Text style={styles.timer}>
              ⏱️ Thời gian còn lại: {state.timeRemaining}s
            </Text>
          )}
          
          <Text style={styles.cycleCount}>
            🔄 Số lần chuyển đèn: {cycleCount}
          </Text>
        </View>

        {/* Điều Khiển */}
        <View style={styles.controlContainer}>
          <TouchableOpacity 
            style={[styles.controlButton, styles.switchButton]}
            onPress={switchLight}
            disabled={state.isAutoMode}
          >
            <Text style={styles.controlButtonText}>
              🚦 Chuyển Đèn
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.controlButton, 
              state.isAutoMode ? styles.stopButton : styles.autoButton
            ]}
            onPress={toggleAutoMode}
          >
            <Text style={styles.controlButtonText}>
              {state.isAutoMode ? '⏹️ Dừng Auto' : '▶️ Chế Độ Auto'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.controlButton, styles.resetButton]}
            onPress={resetTrafficLight}
          >
            <Text style={styles.controlButtonText}>
              🔄 Reset
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quy Tắc Giao Thông */}
        <View style={styles.rulesContainer}>
          <Text style={styles.rulesTitle}>📋 Quy tắc giao thông:</Text>
          <View style={styles.rule}>
            <View style={[styles.miniLight, { backgroundColor: '#44ff44' }]} />
            <Text style={styles.ruleText}>Đèn XANH: Được phép đi</Text>
          </View>
          <View style={styles.rule}>
            <View style={[styles.miniLight, { backgroundColor: '#ffdd44' }]} />
            <Text style={styles.ruleText}>Đèn VÀNG: Chuẩn bị dừng</Text>
          </View>
          <View style={styles.rule}>
            <View style={[styles.miniLight, { backgroundColor: '#ff4444' }]} />
            <Text style={styles.ruleText}>Đèn ĐỎ: Phải dừng lại</Text>
          </View>
        </View>
      </View>

      {/* Learning Notes */}
      <View style={styles.noteContainer}>
        <Text style={styles.noteTitle}>💡 Học về State Machine & Dynamic Styling:</Text>
        <Text style={styles.noteText}>
          • State machine: quản lý trạng thái chuyển đổi có quy tắc
        </Text>
        <Text style={styles.noteText}>
          • Dynamic styling: style thay đổi dựa trên state
        </Text>
        <Text style={styles.noteText}>
          • useEffect với timer: tự động chuyển đổi trạng thái
        </Text>
        <Text style={styles.noteText}>
          • Animated API: tạo hiệu ứng chuyển cảnh mượt
        </Text>
        <Text style={styles.noteText}>
          • Conditional rendering: hiển thị UI dựa trên điều kiện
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
  trafficLightContainer: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  lightPost: {
    backgroundColor: '#2c2c2c',
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  lightBox: {
    alignItems: 'center',
    gap: 15,
  },
  light: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#444',
    shadowRadius: 15,
    elevation: 10,
  },
  statusContainer: {
    alignItems: 'center',
    marginBottom: 25,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    width: '100%',
  },
  currentStatusTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  currentStatus: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  timer: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ff6b35',
    marginBottom: 10,
  },
  cycleCount: {
    fontSize: 16,
    color: '#666',
  },
  controlContainer: {
    width: '100%',
    gap: 15,
    marginBottom: 25,
  },
  controlButton: {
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
  switchButton: {
    backgroundColor: '#007bff',
  },
  autoButton: {
    backgroundColor: '#28a745',
  },
  stopButton: {
    backgroundColor: '#dc3545',
  },
  resetButton: {
    backgroundColor: '#6c757d',
  },
  controlButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rulesContainer: {
    width: '100%',
    backgroundColor: '#fff3cd',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ffeaa7',
  },
  rulesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#856404',
  },
  rule: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  miniLight: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#666',
  },
  ruleText: {
    fontSize: 14,
    color: '#856404',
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

export default TrafficLight;