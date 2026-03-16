import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { updateMockVerificationState } from './index';

export default function VehicleInfoScreen() {
  const insets = useSafeAreaInsets();
  
  const [brand, setBrand] = useState('Mercedes-Benz');
  const [model, setModel] = useState('Sprinter');
  const [plate, setPlate] = useState('MZ-100-VI');
  const [year, setYear] = useState('2018');

  const isFormValid = brand.trim() !== '' && model.trim() !== '' && plate.trim() !== '' && year.trim() !== '';

  const handleSave = () => {
    if (isFormValid) {
      updateMockVerificationState('vehicle_info', 'pending');
      router.back();
    }
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="flex-row items-center border-b border-surface-border bg-white px-4 pb-4 shadow-sm z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal">ავტომობილის მონაცემები</Text>
      </View>

      <ScrollView className="flex-1 px-4 pt-6" showsVerticalScrollIndicator={false}>
         
         <View className="bg-white rounded-3xl p-5 border border-surface-border shadow-sm mb-6">
            <View className="mb-4">
              <Text className="text-sm font-bold text-charcoal mb-2 ml-1">მარკა (მწარმოებელი)</Text>
              <TextInput 
                 value={brand}
                 onChangeText={setBrand}
                 placeholder="მაგ: Ford, Mercedes-Benz"
                 placeholderTextColor="#94A3B8"
                 className="bg-surface-secondary border border-surface-border rounded-xl px-4 py-3.5 text-base font-medium text-charcoal"
              />
            </View>

            <View className="mb-4">
              <Text className="text-sm font-bold text-charcoal mb-2 ml-1">მოდელი</Text>
              <TextInput 
                 value={model}
                 onChangeText={setModel}
                 placeholder="მაგ: Transit"
                 placeholderTextColor="#94A3B8"
                 className="bg-surface-secondary border border-surface-border rounded-xl px-4 py-3.5 text-base font-medium text-charcoal"
              />
            </View>

            <View className="flex-row mb-4">
               <View className="flex-1 mr-3">
                 <Text className="text-sm font-bold text-charcoal mb-2 ml-1">გამოშვების წელი</Text>
                 <TextInput 
                    value={year}
                    onChangeText={setYear}
                    placeholder="მაგ: 2018"
                    keyboardType="numeric"
                    maxLength={4}
                    placeholderTextColor="#94A3B8"
                    className="bg-surface-secondary border border-surface-border rounded-xl px-4 py-3.5 text-base font-medium text-charcoal"
                 />
               </View>
               <View className="flex-1">
                 <Text className="text-sm font-bold text-charcoal mb-2 ml-1">სახ. ნომერი</Text>
                 <TextInput 
                    value={plate}
                    onChangeText={setPlate}
                    placeholder="მაგ: AB-123-CD"
                    autoCapitalize="characters"
                    placeholderTextColor="#94A3B8"
                    className="bg-surface-secondary border border-surface-border rounded-xl px-4 py-3.5 text-base font-medium text-charcoal uppercase"
                 />
               </View>
            </View>
         </View>

         <View className="bg-brand-50 rounded-2xl p-5 mb-6 border border-brand-100 flex-row">
            <Ionicons name="shield-checkmark" size={22} color="#0F2B5B" />
            <Text className="ml-3 text-sm text-brand-900 leading-5 flex-1">
               მონაცემები ზუსტად უნდა ემთხვეოდეს რეგისტრაციის დოკუმენტში (ტექ-პასპორტში) მითითებულ ინფორმაციას.
            </Text>
         </View>

      </ScrollView>

      <View 
        className="bg-white border-t border-surface-border px-6 pt-4 pb-6 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]"
        style={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        <Pressable
          disabled={!isFormValid}
          onPress={handleSave}
          className={`h-14 items-center justify-center rounded-2xl flex-row shadow-sm ${
            isFormValid ? 'bg-brand-900 active:bg-brand-800' : 'bg-surface-tertiary'
          }`}
        >
          <Text className={`text-base font-bold ${isFormValid ? 'text-white' : 'text-charcoal-lighter'}`}>
            შენახვა და გაგრძელება
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
