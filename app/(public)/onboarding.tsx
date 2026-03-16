import { useState, useRef } from 'react';
import { View, Text, Pressable, ScrollView, Dimensions, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/appStore';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    icon: 'cube-outline' as const,
    title: 'მარტივი შეკვეთა',
    description: 'გადაზიდვის შეკვეთის უმარტივესი გზა. გაგზავნეთ თქვენი ტვირთი რამდენიმე წამში.',
    color: '#3B82F6', // accent
  },
  {
    icon: 'car-outline' as const,
    title: 'მძღოლის სწრაფი პოვნა',
    description: 'დაზოგეთ დრო. სისტემა ავტომატურად გაწვდით საუკეთესო და სწრაფ შეთავაზებებს.',
    color: '#059669', // success
  },
  {
    icon: 'chatbubbles-outline' as const,
    title: 'ბროკერის გარეშე',
    description: 'პირდაპირი კავშირი მძღოლთან. არანაირი შუამავალი, კომუნიკაცია და ანგარიშსწორება გამჭვირვალეა.',
    color: '#F59E0B', // warning
  },
  {
    icon: 'location-outline' as const,
    title: 'რეალურ დროში',
    description: 'აკონტროლეთ თქვენი ტვირთი და ნახეთ შეკვეთის სტატუსი რეალურ დროში.',
    color: '#0F2B5B', // brand-900
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const setOnboarded = useAppStore((s) => s.setOnboarded);
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: any) => {
    const x = event.nativeEvent.contentOffset.x;
    const index = Math.round(x / width);
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (activeIndex === SLIDES.length - 1) {
      setOnboarded(true);
      router.replace('/(public)/welcome');
    } else {
      scrollRef.current?.scrollTo({ x: width * (activeIndex + 1), animated: true });
    }
  };

  const skipOnboarding = () => {
    setOnboarded(true);
    router.replace('/(public)/welcome');
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header Skip */}
      <View
        className="flex-row justify-end px-6 pb-2"
        style={{ paddingTop: insets.top + 16 }}
      >
        <Pressable onPress={skipOnboarding} className="px-4 py-2">
          <Text className="text-sm font-bold text-charcoal-lighter">გამოტოვება</Text>
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        className="flex-1"
      >
        {SLIDES.map((slide, index) => (
          <View key={index} style={{ width }} className="items-center px-10 pt-16">
            <View
              className="mb-12 h-64 w-64 items-center justify-center rounded-full border-4 border-surface-tertiary shadow-xl shadow-black/5"
              style={{ backgroundColor: `${slide.color}15` }}
            >
              <View
                className="h-40 w-40 items-center justify-center rounded-full bg-white shadow-md shadow-black/10"
              >
                <Ionicons name={slide.icon} size={80} color={slide.color} />
              </View>
            </View>

            <Text className="mb-4 text-center text-3xl font-bold text-charcoal">
              {slide.title}
            </Text>
            <Text className="text-center text-lg leading-7 text-charcoal-lighter">
              {slide.description}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Pagination & Next Button */}
      <View
        className="flex-row items-center justify-between px-8"
        style={{ paddingBottom: Math.max(insets.bottom, 32), paddingTop: 16 }}
      >
        <View className="flex-row items-center space-x-2">
          {SLIDES.map((_, i) => (
            <Animated.View
              key={i}
              className={`h-2.5 rounded-full ${i === activeIndex ? 'bg-brand-900' : 'bg-surface-tertiary'}`}
              style={{ width: i === activeIndex ? 24 : 10, marginRight: 8 }}
            />
          ))}
        </View>

        <Pressable
          onPress={handleNext}
          className="h-16 w-16 items-center justify-center rounded-full bg-brand-900 shadow-lg shadow-brand-900/30 active:bg-brand-800"
        >
          <Ionicons
            name={activeIndex === SLIDES.length - 1 ? 'checkmark' : 'arrow-forward'}
            size={28}
            color="#FFFFFF"
          />
        </Pressable>
      </View>
    </View>
  );
}
