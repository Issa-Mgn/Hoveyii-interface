import { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { HOVEYII_COLORS } from '@/constants/hoveyii-colors';

const COLORS = HOVEYII_COLORS;

interface AnimatedSearchProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFocusChange?: (focused: boolean) => void;
}

export default function AnimatedSearch({ value, onChangeText, placeholder = "search...", onFocusChange }: AnimatedSearchProps) {
  const [isFocused, setIsFocused] = useState(false);
  const widthAnim = useRef(new Animated.Value(50)).current;
  const inputRef = useRef<TextInput>(null);

  const handleFocus = () => {
    setIsFocused(true);
    onFocusChange?.(true);
    Animated.timing(widthAnim, {
      toValue: 250,
      duration: 500,
      easing: Easing.bezier(0, 0.110, 0.35, 2),
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    if (!value) {
      setIsFocused(false);
      onFocusChange?.(false);
      Animated.timing(widthAnim, {
        toValue: 50,
        duration: 500,
        easing: Easing.bezier(0, 0.110, 0.35, 2),
        useNativeDriver: false,
      }).start();
    }
  };

  const handleIconPress = () => {
    if (!isFocused) {
      inputRef.current?.focus();
    }
  };

  const handleClose = () => {
    onChangeText('');
    setIsFocused(false);
    onFocusChange?.(false);
    Animated.timing(widthAnim, {
      toValue: 50,
      duration: 500,
      easing: Easing.bezier(0, 0.110, 0.35, 2),
      useNativeDriver: false,
    }).start();
    inputRef.current?.blur();
  };

  return (
    <View style={styles.wrapper}>
      {isFocused && (
        <TouchableOpacity 
          style={styles.closeButton}
          onPress={handleClose}
          activeOpacity={0.7}
        >
          <X color={COLORS.primary} size={22} strokeWidth={1.5} />
        </TouchableOpacity>
      )}
      
      {!isFocused && (
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={handleIconPress}
          activeOpacity={0.7}
        >
          <Search color={COLORS.primary} size={25} strokeWidth={1.5} />
        </TouchableOpacity>
      )}
        
      <Animated.View
        style={[
          styles.inputContainer,
          {
            width: widthAnim,
            borderRadius: isFocused ? 0 : 25,
            borderBottomWidth: isFocused ? 3 : 0,
            borderBottomColor: COLORS.primary,
          },
        ]}
      >
        <TextInput
          ref={inputRef}
          style={[styles.input, { color: isFocused ? '#1A1A1A' : '#FFF' }]}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor="#8f8f8f"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: 50,
  },
  inputContainer: {
    height: 50,
    justifyContent: 'center',
    paddingRight: 40,
    shadowColor: '#f3f3f3',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  input: {
    height: '100%',
    paddingLeft: 20,
    paddingRight: 40,
    fontSize: 17,
    fontFamily: 'System',
  },
  iconButton: {
    position: 'absolute',
    left: 0,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  closeButton: {
    position: 'absolute',
    right: 0,
    width: 50,
    height: 50,
    color:COLORS.primary,  
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
});
