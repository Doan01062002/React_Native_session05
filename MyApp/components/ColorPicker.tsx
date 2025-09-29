import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Alert,
  Clipboard
} from 'react-native';

interface PresetColor {
  name: string;
  r: number;
  g: number;
  b: number;
}

const ColorPicker = () => {
  // 3 useState riêng biệt cho R, G, B (0-255)
  const [red, setRed] = useState<number>(128);
  const [green, setGreen] = useState<number>(128);
  const [blue, setBlue] = useState<number>(128);

  // State cho history và favorites
  const [colorHistory, setColorHistory] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Hàm tăng giá trị màu
  const increaseColor = (colorType: 'red' | 'green' | 'blue', step: number = 1) => {
    switch (colorType) {
      case 'red':
        setRed(prev => Math.min(255, prev + step));
        break;
      case 'green':
        setGreen(prev => Math.min(255, prev + step));
        break;
      case 'blue':
        setBlue(prev => Math.min(255, prev + step));
        break;
    }
  };

  // Hàm giảm giá trị màu
  const decreaseColor = (colorType: 'red' | 'green' | 'blue', step: number = 1) => {
    switch (colorType) {
      case 'red':
        setRed(prev => Math.max(0, prev - step));
        break;
      case 'green':
        setGreen(prev => Math.max(0, prev - step));
        break;
      case 'blue':
        setBlue(prev => Math.max(0, prev - step));
        break;
    }
  };

  // Hàm tạo màu RGB string
  const getRgbColor = () => `rgb(${red}, ${green}, ${blue})`;

  // Hàm chuyển đổi RGB sang HEX
  const getRgbToHex = () => {
    const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
  };

  // Hàm reset màu
  const resetColor = () => {
    setRed(128);
    setGreen(128);
    setBlue(128);
  };

  // Hàm random màu
  const randomColor = () => {
    setRed(Math.floor(Math.random() * 256));
    setGreen(Math.floor(Math.random() * 256));
    setBlue(Math.floor(Math.random() * 256));
  };

  // Hàm copy màu
  const copyColorToClipboard = (format: 'rgb' | 'hex') => {
    const colorValue = format === 'rgb' ? getRgbColor() : getRgbToHex();
    Clipboard.setString(colorValue);
    Alert.alert('Đã copy!', `Màu ${colorValue} đã được copy vào clipboard!`);
    
    // Thêm vào history
    setColorHistory(prev => {
      const newHistory = [colorValue, ...prev.filter(c => c !== colorValue)];
      return newHistory.slice(0, 10); // Giữ tối đa 10 màu
    });
  };

  // Hàm thêm vào favorites
  const addToFavorites = () => {
    const hexColor = getRgbToHex();
    if (!favorites.includes(hexColor)) {
      setFavorites(prev => [...prev, hexColor]);
      Alert.alert('Thành công', 'Đã thêm màu vào danh sách yêu thích!');
    } else {
      Alert.alert('Thông báo', 'Màu này đã có trong danh sách yêu thích!');
    }
  };

  // Hàm áp dụng màu từ hex
  const applyHexColor = (hex: string) => {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    
    setRed(r);
    setGreen(g);
    setBlue(b);
  };

  // Preset colors
  const presetColors: PresetColor[] = [
    { name: 'Đỏ', r: 255, g: 0, b: 0 },
    { name: 'Xanh lá', r: 0, g: 255, b: 0 },
    { name: 'Xanh dương', r: 0, g: 0, b: 255 },
    { name: 'Vàng', r: 255, g: 255, b: 0 },
    { name: 'Tím', r: 255, g: 0, b: 255 },
    { name: 'Cyan', r: 0, g: 255, b: 255 },
    { name: 'Trắng', r: 255, g: 255, b: 255 },
    { name: 'Đen', r: 0, g: 0, b: 0 },
  ];

  // Component cho điều khiển màu
  const ColorControl = ({ 
    colorName, 
    colorValue, 
    colorType, 
    color 
  }: {
    colorName: string;
    colorValue: number;
    colorType: 'red' | 'green' | 'blue';
    color: string;
  }) => (
    <View style={styles.colorControl}>
      <View style={styles.colorInfo}>
        <Text style={[styles.colorName, { color }]}>{colorName}:</Text>
        <Text style={styles.colorValue}>{colorValue}</Text>
      </View>

      <View style={styles.controlButtons}>
        {/* Buttons giảm */}
        <TouchableOpacity 
          style={[styles.controlButton, styles.decreaseButton]}
          onPress={() => decreaseColor(colorType, 10)}
        >
          <Text style={styles.controlButtonText}>--</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.controlButton, styles.decreaseButton]}
          onPress={() => decreaseColor(colorType, 1)}
        >
          <Text style={styles.controlButtonText}>-</Text>
        </TouchableOpacity>

        {/* Thanh màu hiện tại */}
        <View style={[
          styles.colorBar, 
          { backgroundColor: `rgb(${colorType === 'red' ? colorValue : 0}, ${colorType === 'green' ? colorValue : 0}, ${colorType === 'blue' ? colorValue : 0})` }
        ]} />

        {/* Buttons tăng */}
        <TouchableOpacity 
          style={[styles.controlButton, styles.increaseButton]}
          onPress={() => increaseColor(colorType, 1)}
        >
          <Text style={styles.controlButtonText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.controlButton, styles.increaseButton]}
          onPress={() => increaseColor(colorType, 10)}
        >
          <Text style={styles.controlButtonText}>++</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Bài 10: Công Cụ Chọn Màu</Text>
      
      <View style={styles.colorPickerContainer}>
        {/* Preview Area */}
        <View style={[styles.colorPreview, { backgroundColor: getRgbColor() }]}>
          <View style={styles.colorInfoOverlay}>
            <Text style={styles.previewText}>
              {getRgbColor()}
            </Text>
            <Text style={styles.previewText}>
              {getRgbToHex()}
            </Text>
          </View>
        </View>

        {/* Color Values Display */}
        <View style={styles.valuesDisplay}>
          <View style={styles.valueItem}>
            <Text style={styles.valueLabel}>RGB:</Text>
            <Text style={styles.valueText}>{getRgbColor()}</Text>
          </View>
          <View style={styles.valueItem}>
            <Text style={styles.valueLabel}>HEX:</Text>
            <Text style={styles.valueText}>{getRgbToHex()}</Text>
          </View>
        </View>

        {/* RGB Controls */}
        <View style={styles.controlsSection}>
          <ColorControl 
            colorName="Red (Đỏ)" 
            colorValue={red} 
            colorType="red" 
            color="#ff4444" 
          />
          <ColorControl 
            colorName="Green (Xanh lá)" 
            colorValue={green} 
            colorType="green" 
            color="#44ff44" 
          />
          <ColorControl 
            colorName="Blue (Xanh dương)" 
            colorValue={blue} 
            colorType="blue" 
            color="#4444ff" 
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.copyButton]}
            onPress={() => copyColorToClipboard('rgb')}
          >
            <Text style={styles.actionButtonText}>📋 Copy RGB</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.copyButton]}
            onPress={() => copyColorToClipboard('hex')}
          >
            <Text style={styles.actionButtonText}>📋 Copy HEX</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.favoriteButton]}
            onPress={addToFavorites}
          >
            <Text style={styles.actionButtonText}>❤️ Yêu thích</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.randomButton]}
            onPress={randomColor}
          >
            <Text style={styles.actionButtonText}>🎲 Random</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionButton, styles.resetButton]}
            onPress={resetColor}
          >
            <Text style={styles.actionButtonText}>🔄 Reset</Text>
          </TouchableOpacity>
        </View>

        {/* Preset Colors */}
        <View style={styles.presetsSection}>
          <Text style={styles.sectionTitle}>🎨 Màu có sẵn:</Text>
          <View style={styles.presetGrid}>
            {presetColors.map((preset, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.presetColor,
                  { backgroundColor: `rgb(${preset.r}, ${preset.g}, ${preset.b})` }
                ]}
                onPress={() => {
                  setRed(preset.r);
                  setGreen(preset.g);
                  setBlue(preset.b);
                }}
              >
                <Text style={[
                  styles.presetText,
                  { color: preset.r + preset.g + preset.b > 400 ? '#000' : '#fff' }
                ]}>
                  {preset.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Favorites */}
        {favorites.length > 0 && (
          <View style={styles.favoritesSection}>
            <Text style={styles.sectionTitle}>❤️ Màu yêu thích:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.favoritesList}>
                {favorites.map((hex, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[styles.favoriteColor, { backgroundColor: hex }]}
                    onPress={() => applyHexColor(hex)}
                  >
                    <Text style={[
                      styles.favoriteText,
                      { color: parseInt(hex.substring(1), 16) > 0x888888 ? '#000' : '#fff' }
                    ]}>
                      {hex}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        )}
      </View>

      {/* Learning Notes */}
      <View style={styles.noteContainer}>
        <Text style={styles.noteTitle}>💡 Tổng hợp kiến thức React Native:</Text>
        <Text style={styles.noteText}>
          • Multiple useState: quản lý 3 state độc lập (R, G, B)
        </Text>
        <Text style={styles.noteText}>
          • Dynamic styling: backgroundColor thay đổi real-time
        </Text>
        <Text style={styles.noteText}>
          • Event handling: buttons +/- với validation (0-255)
        </Text>
        <Text style={styles.noteText}>
          • Component composition: ColorControl reusable component
        </Text>
        <Text style={styles.noteText}>
          • Advanced features: clipboard, favorites, presets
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
  colorPickerContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  colorPreview: {
    height: 120,
    borderRadius: 15,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  colorInfoOverlay: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  previewText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  valuesDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  valueItem: {
    alignItems: 'center',
  },
  valueLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  valueText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  controlsSection: {
    marginBottom: 20,
  },
  colorControl: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  colorInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  colorName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  colorValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  controlButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controlButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  decreaseButton: {
    backgroundColor: '#dc3545',
  },
  increaseButton: {
    backgroundColor: '#28a745',
  },
  controlButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  colorBar: {
    flex: 1,
    height: 20,
    marginHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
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
  copyButton: {
    backgroundColor: '#17a2b8',
  },
  favoriteButton: {
    backgroundColor: '#e83e8c',
  },
  randomButton: {
    backgroundColor: '#6f42c1',
  },
  resetButton: {
    backgroundColor: '#6c757d',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  presetsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  presetColor: {
    width: 70,
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  presetText: {
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  favoritesSection: {
    marginBottom: 20,
  },
  favoritesList: {
    flexDirection: 'row',
    gap: 10,
  },
  favoriteColor: {
    width: 80,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  favoriteText: {
    fontSize: 10,
    fontWeight: 'bold',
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

export default ColorPicker;