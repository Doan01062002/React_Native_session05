import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Dimensions,
  Alert 
} from 'react-native';

const { width } = Dimensions.get('window');

type OperatorType = '+' | '-' | '*' | '/' | null;

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: OperatorType;
  waitingForOperand: boolean;
}

const Calculator = () => {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operator: null,
    waitingForOperand: false,
  });

  // Hàm xử lý khi nhấn số
  const handleNumber = (num: string) => {
    if (state.waitingForOperand) {
      setState({
        ...state,
        display: num,
        waitingForOperand: false,
      });
    } else {
      setState({
        ...state,
        display: state.display === '0' ? num : state.display + num,
      });
    }
  };

  // Hàm xử lý khi nhấn dấu thập phân
  const handleDecimal = () => {
    if (state.waitingForOperand) {
      setState({
        ...state,
        display: '0.',
        waitingForOperand: false,
      });
    } else if (state.display.indexOf('.') === -1) {
      setState({
        ...state,
        display: state.display + '.',
      });
    }
  };

  // Hàm xử lý khi nhấn phép toán
  const handleOperator = (nextOperator: OperatorType) => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue === null) {
      setState({
        ...state,
        previousValue: inputValue,
        operator: nextOperator,
        waitingForOperand: true,
      });
    } else if (state.operator) {
      const currentValue = state.previousValue || 0;
      const newValue = calculate(currentValue, inputValue, state.operator);

      setState({
        ...state,
        display: String(newValue),
        previousValue: newValue,
        operator: nextOperator,
        waitingForOperand: true,
      });
    }
  };

  // Hàm tính toán
  const calculate = (firstValue: number, secondValue: number, operator: OperatorType): number => {
    switch (operator) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        if (secondValue === 0) {
          Alert.alert('Lỗi', 'Không thể chia cho 0!');
          return firstValue;
        }
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  // Hàm xử lý khi nhấn "="
  const handleEquals = () => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue !== null && state.operator) {
      const newValue = calculate(state.previousValue, inputValue, state.operator);
      
      setState({
        ...state,
        display: String(newValue),
        previousValue: null,
        operator: null,
        waitingForOperand: true,
      });
    }
  };

  // Hàm xử lý khi nhấn "C" (Clear)
  const handleClear = () => {
    setState({
      display: '0',
      previousValue: null,
      operator: null,
      waitingForOperand: false,
    });
  };

  // Hàm xử lý khi nhấn "AC" (All Clear)
  const handleAllClear = () => {
    handleClear();
    Alert.alert('Đã xóa', 'Máy tính đã được reset!');
  };

  // Hàm xử lý khi nhấn "+/-" (Toggle Sign)
  const handleToggleSign = () => {
    const value = parseFloat(state.display);
    setState({
      ...state,
      display: String(value * -1),
    });
  };

  // Hàm xử lý khi nhấn "%" (Percent)
  const handlePercent = () => {
    const value = parseFloat(state.display);
    setState({
      ...state,
      display: String(value / 100),
    });
  };

  // Component Button
  const Button = ({ 
    title, 
    onPress, 
    style, 
    textStyle 
  }: {
    title: string;
    onPress: () => void;
    style?: any;
    textStyle?: any;
  }) => (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bài 8: Máy Tính Bỏ Túi</Text>
      
      <View style={styles.calculator}>
        {/* Display Screen */}
        <View style={styles.display}>
          <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
            {state.display}
          </Text>
          <Text style={styles.operatorDisplay}>
            {state.previousValue !== null && state.operator && 
              `${state.previousValue} ${state.operator}`
            }
          </Text>
        </View>

        {/* Button Grid */}
        <View style={styles.buttonGrid}>
          {/* Row 1 */}
          <View style={styles.buttonRow}>
            <Button
              title="AC"
              onPress={handleAllClear}
              style={styles.functionButton}
              textStyle={styles.functionButtonText}
            />
            <Button
              title="C"
              onPress={handleClear}
              style={styles.functionButton}
              textStyle={styles.functionButtonText}
            />
            <Button
              title="+/-"
              onPress={handleToggleSign}
              style={styles.functionButton}
              textStyle={styles.functionButtonText}
            />
            <Button
              title="÷"
              onPress={() => handleOperator('/')}
              style={styles.operatorButton}
              textStyle={styles.operatorButtonText}
            />
          </View>

          {/* Row 2 */}
          <View style={styles.buttonRow}>
            <Button title="7" onPress={() => handleNumber('7')} />
            <Button title="8" onPress={() => handleNumber('8')} />
            <Button title="9" onPress={() => handleNumber('9')} />
            <Button
              title="×"
              onPress={() => handleOperator('*')}
              style={styles.operatorButton}
              textStyle={styles.operatorButtonText}
            />
          </View>

          {/* Row 3 */}
          <View style={styles.buttonRow}>
            <Button title="4" onPress={() => handleNumber('4')} />
            <Button title="5" onPress={() => handleNumber('5')} />
            <Button title="6" onPress={() => handleNumber('6')} />
            <Button
              title="−"
              onPress={() => handleOperator('-')}
              style={styles.operatorButton}
              textStyle={styles.operatorButtonText}
            />
          </View>

          {/* Row 4 */}
          <View style={styles.buttonRow}>
            <Button title="1" onPress={() => handleNumber('1')} />
            <Button title="2" onPress={() => handleNumber('2')} />
            <Button title="3" onPress={() => handleNumber('3')} />
            <Button
              title="+"
              onPress={() => handleOperator('+')}
              style={styles.operatorButton}
              textStyle={styles.operatorButtonText}
            />
          </View>

          {/* Row 5 */}
          <View style={styles.buttonRow}>
            <Button
              title="0"
              onPress={() => handleNumber('0')}
              style={styles.zeroButton}
            />
            <Button title="." onPress={handleDecimal} />
            <Button
              title="="
              onPress={handleEquals}
              style={styles.equalsButton}
              textStyle={styles.equalsButtonText}
            />
          </View>
        </View>

        {/* Quick Operations */}
        <View style={styles.quickOps}>
          <Text style={styles.quickOpsTitle}>🚀 Phép toán nhanh:</Text>
          <View style={styles.quickOpsRow}>
            <Button
              title="√"
              onPress={() => {
                const value = parseFloat(state.display);
                if (value >= 0) {
                  setState({ ...state, display: String(Math.sqrt(value)) });
                } else {
                  Alert.alert('Lỗi', 'Không thể tính căn bậc 2 của số âm!');
                }
              }}
              style={styles.quickOpButton}
              textStyle={styles.quickOpText}
            />
            <Button
              title="x²"
              onPress={() => {
                const value = parseFloat(state.display);
                setState({ ...state, display: String(value * value) });
              }}
              style={styles.quickOpButton}
              textStyle={styles.quickOpText}
            />
            <Button
              title="%"
              onPress={handlePercent}
              style={styles.quickOpButton}
              textStyle={styles.quickOpText}
            />
          </View>
        </View>
      </View>

      {/* Learning Notes */}
      <View style={styles.noteContainer}>
        <Text style={styles.noteTitle}>💡 Học về State Management & Grid Layout:</Text>
        <Text style={styles.noteText}>
          • Quản lý multiple states: display, operator, previousValue
        </Text>
        <Text style={styles.noteText}>
          • Grid layout với Flexbox (flexDirection: 'row')
        </Text>
        <Text style={styles.noteText}>
          • Event handling cho nhiều loại buttons khác nhau
        </Text>
        <Text style={styles.noteText}>
          • Logic tính toán với error handling (chia 0)
        </Text>
        <Text style={styles.noteText}>
          • Responsive design với Dimensions API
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
  calculator: {
    backgroundColor: '#000',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  display: {
    backgroundColor: '#1c1c1c',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    minHeight: 100,
    justifyContent: 'center',
  },
  displayText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '200',
    textAlign: 'right',
  },
  operatorDisplay: {
    color: '#888',
    fontSize: 16,
    textAlign: 'right',
    marginTop: 5,
  },
  buttonGrid: {
    gap: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '400',
  },
  functionButton: {
    backgroundColor: '#a6a6a6',
  },
  functionButtonText: {
    color: '#000',
    fontSize: 20,
  },
  operatorButton: {
    backgroundColor: '#ff9500',
  },
  operatorButtonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
  },
  equalsButton: {
    backgroundColor: '#ff9500',
  },
  equalsButtonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
  },
  zeroButton: {
    flex: 2,
    marginRight: 10,
  },
  quickOps: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#1c1c1c',
    borderRadius: 15,
  },
  quickOpsTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  quickOpsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickOpButton: {
    flex: 1,
    height: 50,
    backgroundColor: '#444',
  },
  quickOpText: {
    color: '#fff',
    fontSize: 18,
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

export default Calculator;