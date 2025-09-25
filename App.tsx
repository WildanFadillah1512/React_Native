import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Animated, Easing, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';

// --- Definisi Tipe ---
type TimePeriod = 'morning' | 'afternoon' | 'evening' | 'night';

type TimePeriodConfig = {
  colors: string[];
  icon: string;
  greeting: string;
};

type GradientBackgroundProps = {
  colors: string[];
};

// --- Konfigurasi Tema & Desain ---
const theme = {
  fonts: {
    // Pastikan font Poppins sudah ditambahkan di android/app/src/main/assets/fonts/
    regular: 'Poppins-Regular',
    bold: 'Poppins-Bold',
    light: 'Poppins-Light',
  },
  colors: {
    textLight: '#FFFFFF',
    shadow: 'rgba(0, 0, 0, 0.25)',
  },
};

const timeOfDayConfig: Record<TimePeriod, TimePeriodConfig> = {
  morning: {
    colors: ['#81C7F5', '#3C8CE7'],
    icon: 'sunrise',
    greeting: 'Good Morning',
  },
  afternoon: {
    colors: ['#FAD961', '#F76B1C'],
    icon: 'sun',
    greeting: 'Good Afternoon',
  },
  evening: {
    colors: ['#F83600', '#F9D423'],
    icon: 'sunset',
    greeting: 'Good Evening',
  },
  night: {
    colors: ['#0F2027', '#203A43', '#2C5364'],
    icon: 'moon',
    greeting: 'Good Night',
  },
};

// --- Custom Hook untuk Logika Waktu ---
const useTimeOfDay = (): TimeP\

-dconst [period, setPeriod] = useState<TimePeriod>('morning');

  useEffect(() => {
    const updatePeriod = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) setPeriod('morning');
      else if (hour >= 12 && hour < 17) setPeriod('afternoon');
      else if (hour >= 17 && hour < 20) setPeriod('evening');
      else setPeriod('night');
    };

    updatePeriod();
    const interval = setInterval(updatePeriod, 60000); // Cek setiap menit
    return () => clearInterval(interval);
  }, []);

  return timeOfDayConfig[period];
};

// --- Komponen Latar Belakang Gradasi ---
const GradientBackground: React.FC<GradientBackgroundProps> = ({ colors }) => {
  return <LinearGradient colors={colors} style={StyleSheet.absoluteFill} />;
};

// --- Komponen Utama Aplikasi ---
const App: React.FC = (): React.JSX.Element => {
  const timeConfig = useTimeOfDay();
  const slideUpAnim = useRef(new Animated.Value(30)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Reset animasi saat konfigurasi waktu berubah
    slideUpAnim.setValue(30);
    fadeAnim.setValue(0);

    Animated.parallel([
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 1200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  }, [timeConfig, slideUpAnim, fadeAnim]); // ✅ Tambahkan dependency agar tidak warning

  const animatedStyle = {
    opacity: fadeAnim,
    transform: [{ translateY: slideUpAnim }],
  };

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <GradientBackground colors={timeConfig.colors} />
        <View style={styles.container}>
          <Animated.View style={[styles.contentContainer, animatedStyle]}>
            <Icon name={timeConfig.icon} size={60} color={theme.colors.textLight} style={styles.icon} />
            <Text style={styles.greetingText}>{timeConfig.greeting}</Text>
            <Text style={styles.titleText}>Hello World</Text>
            {/* ✅ Ganti <br> dengan {"\n"} */}
            <Text style={styles.subtitleText}>
              Happy Nice Day!!!{"\n"}Wildan Fadillah
            </Text>
          </Animated.View>
        </View>
      </SafeAreaView>
    </>
  );
};

// --- StyleSheet ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  contentContainer: {
    alignItems: 'center',
  },
  icon: {
    marginBottom: 24,
    textShadowColor: theme.colors.shadow,
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  greetingText: {
    fontFamily: theme.fonts.light,
    fontSize: 24,
    color: theme.colors.textLight,
    letterSpacing: 1,
    opacity: 0.9,
    marginBottom: 8,
    textShadowColor: theme.colors.shadow,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  titleText: {
    fontFamily: theme.fonts.bold,
    fontSize: 52,
    color: theme.colors.textLight,
    letterSpacing: -1,
    marginBottom: 12,
    textShadowColor: theme.colors.shadow,
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  subtitleText: {
    fontFamily: theme.fonts.regular,
    fontSize: 18,
    color: theme.colors.textLight,
    opacity: 0.8,
    textAlign: 'center',
    textShadowColor: theme.colors.shadow,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});

export default App;
