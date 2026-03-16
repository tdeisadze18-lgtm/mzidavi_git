import { useState } from 'react';
import { View, Text, ScrollView, Pressable, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { useRequestStore } from '@/store/requestStore';
import { useAuthStore } from '@/store/authStore';
import type { CargoType } from '@/types/request';
import { CargoTypeLabels } from '@/types/request';

const CATEGORIES: { id: CargoType; icon: any; color: string; bg: string }[] = [
  { id: 'furniture', icon: 'bed', color: '#3B82F6', bg: 'bg-blue-50' },
  { id: 'moving', icon: 'home', color: '#10B981', bg: 'bg-emerald-50' },
  { id: 'small_box', icon: 'cube', color: '#F59E0B', bg: 'bg-amber-50' },
  { id: 'large_truck', icon: 'bus', color: '#0F2B5B', bg: 'bg-indigo-50' },
  { id: 'construction', icon: 'construct', color: '#8B5CF6', bg: 'bg-purple-50' },
  { id: 'tow_truck', icon: 'car', color: '#EF4444', bg: 'bg-red-50' },
  { id: 'electronics', icon: 'tv', color: '#EC4899', bg: 'bg-pink-50' },
  { id: 'store_pickup', icon: 'cart', color: '#14B8A6', bg: 'bg-teal-50' },
];

const LOCATIONS = ['თბილისი', 'ბათუმი', 'ქუთაისი', 'რუსთავი', 'მცხეთა', 'გორი'];

export default function CreateRequestScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const addRequest = useRequestStore((s) => s.addRequest);

  // Wizard state
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Category
  const [category, setCategory] = useState<CargoType | null>(null);

  // Step 2: Details
  const [description, setDescription] = useState('');
  const [weight, setWeight] = useState('');
  const [needsWorkers, setNeedsWorkers] = useState<boolean | null>(null);
  const [floorNumber, setFloorNumber] = useState('');
  const [hasElevator, setHasElevator] = useState<boolean | null>(null);

  // Step 3: Locations
  const [fromCity, setFromCity] = useState('');
  const [fromAddress, setFromAddress] = useState('');
  const [toCity, setToCity] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');

  const handleNext = () => {
    if (step === 1 && !category) {
      Alert.alert('შეცდომა', 'გთხოვთ აირჩიოთ კატეგორია');
      return;
    }
    if (step === 2 && !description) {
      Alert.alert('შეცდომა', 'გთხოვთ მოკლედ აღწეროთ ტვირთი');
      return;
    }
    if (step === 3 && (!fromCity || !toCity || !preferredDate)) {
      Alert.alert('შეცდომა', 'გთხოვთ შეავსოთ სავალდებულო მისამართები და თარიღი');
      return;
    }

    if (step < 4) setStep((s) => (s + 1) as any);
  };

  const handleSubmit = () => {
    if (!category) return;

    // Simulate basic pricing calculation
    const calculatedPrice = category === 'moving' ? 150 : category === 'furniture' ? 80 : 50;

    addRequest({
      customerId: user?.id || 'c1',
      customerName: user?.name || 'გიორგი მამალაძე',
      fromCity,
      fromAddress,
      toCity,
      toAddress,
      cargoType: category,
      cargoDescription: description + (needsWorkers ? ' (საჭიროებს მუშებს)' : ''),
      estimatedWeight: weight ? Number(weight) : null,
      price: calculatedPrice,
      preferredDate,
      preferredTime,
      workersNeeded: needsWorkers ?? false,
      floorNumber: floorNumber || undefined,
      hasElevator: hasElevator ?? undefined,
    });

    router.replace('/(customer)/requests');
  };

  // --- Step Renders ---

  const renderStep1 = () => (
    <View className="flex-1">
      <Text className="mb-6 text-2xl font-bold text-charcoal">აირჩიეთ კატეგორია</Text>
      <View className="flex-row flex-wrap justify-between">
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => setCategory(cat.id)}
            className={`mb-4 w-[48%] items-center rounded-2xl border-2 p-5 ${
              category === cat.id
                ? 'border-brand-900 bg-brand-50'
                : 'border-surface-border bg-white'
            }`}
          >
            <View className={`mb-3 h-14 w-14 items-center justify-center rounded-full ${cat.bg}`}>
              <Ionicons name={cat.icon} size={28} color={cat.color} />
            </View>
            <Text className="text-center text-sm font-bold text-charcoal">
              {CargoTypeLabels[cat.id]}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View className="flex-1">
      <Text className="mb-6 text-2xl font-bold text-charcoal">ტვირთის დეტალები</Text>
      
      <Input
        label="რა უნდა გადაიტანოთ? (აღწერა) *"
        placeholder="მაგ: 1 დივანი, 2 სავარძელი..."
        value={description}
        onChangeText={setDescription}
        multiline
      />
      
      <Input
        label="წონა (კგ) / სურვილისამებრ"
        placeholder="მაგ: 150"
        value={weight}
        onChangeText={setWeight}
        keyboardType="numeric"
      />

      <View className="mb-4 mt-2 border-t border-surface-border pt-4">
        <Text className="mb-3 text-sm font-bold text-charcoal">დაგჭირდებათ მუშები? *</Text>
        <View className="flex-row space-x-3 gap-3">
          <Pressable
            onPress={() => setNeedsWorkers(true)}
            className={`flex-1 flex-row items-center justify-center rounded-2xl border-2 py-3 ${
              needsWorkers === true ? 'border-brand-900 bg-brand-50' : 'border-surface-border bg-white'
            }`}
          >
            <Ionicons name="people" size={20} color={needsWorkers === true ? '#0F2B5B' : '#94A3B8'} />
            <Text className={`ml-2 font-bold ${needsWorkers === true ? 'text-brand-900' : 'text-charcoal-lighter'}`}>კი</Text>
          </Pressable>
          <Pressable
            onPress={() => setNeedsWorkers(false)}
            className={`flex-1 flex-row items-center justify-center rounded-2xl border-2 py-3 ${
              needsWorkers === false ? 'border-brand-900 bg-brand-50' : 'border-surface-border bg-white'
            }`}
          >
             <Ionicons name="close-circle" size={20} color={needsWorkers === false ? '#0F2B5B' : '#94A3B8'} />
            <Text className={`ml-2 font-bold ${needsWorkers === false ? 'text-brand-900' : 'text-charcoal-lighter'}`}>არა</Text>
          </Pressable>
        </View>
      </View>

      {needsWorkers && (
        <View className="mb-6 rounded-2xl bg-surface-tertiary p-4">
          <Input
            label="რომელ სართულზეა?"
            placeholder="მაგ: 5"
            value={floorNumber}
            onChangeText={setFloorNumber}
            keyboardType="numeric"
          />
          <Text className="mb-2 text-sm font-bold text-charcoal">არის ლიფტი?</Text>
          <View className="flex-row gap-3">
            <Pressable
              onPress={() => setHasElevator(true)}
              className={`flex-1 items-center rounded-xl py-2 ${
                hasElevator === true ? 'bg-success' : 'bg-white border border-surface-border'
              }`}
            >
              <Text className={hasElevator === true ? 'text-white font-bold' : 'text-charcoal'}>კი</Text>
            </Pressable>
            <Pressable
              onPress={() => setHasElevator(false)}
              className={`flex-1 items-center rounded-xl py-2 ${
                hasElevator === false ? 'bg-brand-900' : 'bg-white border border-surface-border'
              }`}
            >
              <Text className={hasElevator === false ? 'text-white font-bold' : 'text-charcoal'}>არა</Text>
            </Pressable>
          </View>
        </View>
      )}

      <Pressable className="mt-4 flex-row items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50 py-5 active:bg-brand-100">
        <Ionicons name="camera" size={24} color="#0F2B5B" />
        <Text className="ml-2 text-base font-bold text-brand-900">ფოტოების დამატება</Text>
      </Pressable>
    </View>
  );

  const renderStep3 = () => (
    <View className="flex-1">
      <Text className="mb-6 text-2xl font-bold text-charcoal">ლოკაციები და დრო</Text>
      
      <View className="mb-6 relative pb-4">
         <View className="absolute left-6 top-8 bottom-8 w-0.5 bg-surface-border" />
         
         <View className="mb-6">
           <View className="flex-row items-center mb-2">
             <View className="h-4 w-4 rounded-full bg-accent border-[3px] border-white shadow-sm z-10 mr-2 ml-[18px]" />
             <Text className="font-bold text-charcoal">საიდან წამოვიღოთ?</Text>
           </View>
           <View className="pl-11">
             <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
                {LOCATIONS.map((loc) => (
                  <Pressable
                    key={'from'+loc}
                    onPress={() => setFromCity(loc)}
                    className={`mr-2 rounded-full px-4 py-2 ${
                      fromCity === loc ? 'bg-brand-900' : 'border border-surface-border bg-white'
                    }`}
                  >
                    <Text className={`text-sm ${fromCity === loc ? 'font-medium text-white' : 'text-charcoal-light'}`}>
                      {loc}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
             <Input
               placeholder="ზუსტი მისამართი (ქუჩა, ნომერი)"
               value={fromAddress}
               onChangeText={setFromAddress}
             />
           </View>
         </View>

         <View>
           <View className="flex-row items-center mb-2">
             <View className="h-4 w-4 rounded-full bg-success border-[3px] border-white shadow-sm z-10 mr-2 ml-[18px]" />
             <Text className="font-bold text-charcoal">სად მივიტანოთ?</Text>
           </View>
           <View className="pl-11">
             <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
                {LOCATIONS.map((loc) => (
                  <Pressable
                    key={'to'+loc}
                    onPress={() => setToCity(loc)}
                    className={`mr-2 rounded-full px-4 py-2 ${
                      toCity === loc ? 'bg-brand-900' : 'border border-surface-border bg-white'
                    }`}
                  >
                    <Text className={`text-sm ${toCity === loc ? 'font-medium text-white' : 'text-charcoal-light'}`}>
                      {loc}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
             <Input
               placeholder="ზუსტი მისამართი (ქუჩა, ნომერი)"
               value={toAddress}
               onChangeText={setToAddress}
             />
           </View>
         </View>
      </View>

      <View className="pt-2 border-t border-surface-border">
         <Text className="mt-4 mb-2 text-sm font-bold text-charcoal">როდის გსურთ გადაზიდვა?</Text>
         <Input
           placeholder="მაგ: ხვალ, 14 მაისს"
           value={preferredDate}
           onChangeText={setPreferredDate}
         />
         <Input
           placeholder="დრო (მაგ: 14:00 - 16:00) / სურვილისამებრ"
           value={preferredTime}
           onChangeText={setPreferredTime}
         />
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View className="flex-1">
      <Text className="mb-6 text-2xl font-bold text-charcoal">შეკვეთის შეჯამება</Text>
      
      <View className="rounded-3xl border border-surface-border bg-white p-5 shadow-sm mb-6">
        <View className="flex-row items-center justify-between border-b border-surface-border pb-4 mb-4">
          <View className="flex-row items-center">
             <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-50 mr-3">
               {category && (
                 <Ionicons name={CATEGORIES.find(c => c.id === category)?.icon || 'cube'} size={20} color="#0F2B5B" />
               )}
             </View>
             <Text className="text-base font-bold text-charcoal">{category ? CargoTypeLabels[category] : ''}</Text>
          </View>
          <Pressable onPress={() => setStep(1)}>
            <Text className="text-sm font-bold text-accent">შეცვლა</Text>
          </Pressable>
        </View>

        <View className="mb-4">
          <Text className="text-xs text-charcoal-lighter mb-1">მარშრუტი</Text>
          <Text className="text-base font-medium text-charcoal">{fromCity} ➔ {toCity}</Text>
          <Text className="text-sm text-charcoal-light mt-1">{fromAddress} -დან</Text>
          <Text className="text-sm text-charcoal-light">{toAddress} -მდე</Text>
        </View>

        <View className="mb-4">
          <Text className="text-xs text-charcoal-lighter mb-1">თარიღი და დრო</Text>
          <Text className="text-base font-medium text-charcoal">{preferredDate} {preferredTime ? `/ ${preferredTime}` : ''}</Text>
        </View>

        <View className="mb-4">
          <Text className="text-xs text-charcoal-lighter mb-1">დამატებითი</Text>
          <Text className="text-sm font-medium text-charcoal">
            მუშები: {needsWorkers ? 'კი' : 'არა'}
          </Text>
          {needsWorkers && (
            <Text className="text-sm text-charcoal">
              სართული: {floorNumber || '-'} {hasElevator ? '(ლიფტით)' : '(ულიფტოდ)'}
            </Text>
          )}
        </View>

      </View>

      <View className="rounded-3xl bg-brand-900 p-6 flex-row items-center justify-between shadow-lg shadow-brand-900/20">
        <View>
          <Text className="text-brand-200 text-sm mb-1">სავარაუდო ღირებულება</Text>
          <Text className="text-white text-3xl font-bold">~ 120 ₾</Text>
        </View>
        <Ionicons name="shield-checkmark" size={32} color="#10B981" />
      </View>
      <Text className="text-center text-xs text-charcoal-lighter mt-4 px-4">
        საბოლოო ფასი დადგინდება მძღოლებთან შეთანხმების საფუძველზე. მზიდავი არ არიცხავს დამატებით საკომისიოს.
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-surface-secondary" 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header with Progress */}
      <View
        className="bg-white px-4 pb-4 border-b border-surface-border shadow-sm z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <Pressable
            onPress={() => {
              if (step > 1) setStep((s) => (s - 1) as any);
              else router.back();
            }}
            className="h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary"
          >
            <Ionicons name="arrow-back" size={22} color="#1E293B" />
          </Pressable>
          <Text className="text-base font-bold text-charcoal">ნაბიჯი {step} / 4</Text>
          <Pressable onPress={() => router.back()} className="h-10 w-10 items-center justify-center">
            <Ionicons name="close" size={24} color="#94A3B8" />
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View className="flex-row h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
          <View 
            className="h-full bg-brand-900 rounded-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </View>
      </View>

      <ScrollView 
        className="flex-1 px-6 pt-6"
        showsVerticalScrollIndicator={false}
      >
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
        <View className="h-24" />
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View 
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-surface-border px-6 pt-4 shadow-2xl"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      >
        {step < 4 ? (
          <Pressable
            onPress={handleNext}
            className="flex-row items-center justify-center rounded-2xl bg-brand-900 py-[18px] active:bg-brand-800"
          >
            <Text className="text-base font-bold text-white tracking-wide">შემდეგი</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" className="ml-2" style={{ marginLeft: 8 }} />
          </Pressable>
        ) : (
          <Pressable
            onPress={handleSubmit}
            className="flex-row items-center justify-center rounded-2xl bg-success py-[18px] active:bg-emerald-600 shadow-md shadow-success/20"
          >
            <Ionicons name="checkmark-circle" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-base font-bold text-white tracking-wide">გამოქვეყნება</Text>
          </Pressable>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
