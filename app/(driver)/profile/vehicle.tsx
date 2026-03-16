import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DriverVehicleScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="flex-row items-center bg-white px-4 pb-4 border-b border-surface-border"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal">ჩემი მანქანა</Text>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="mb-4 rounded-2xl bg-white border border-surface-border p-5">
           <Text className="text-xs font-semibold text-charcoal-light">სატრანსპორტო საშუალება</Text>
           <Text className="text-xl font-bold text-charcoal mt-1">Mercedes-Benz Sprinter</Text>
           <View className="mt-3 flex-row items-center">
             <View className="rounded bg-brand-50 px-3 py-1 border border-brand-200">
               <Text className="font-bold tracking-widest text-brand-900">AA-123-BB</Text>
             </View>
           </View>
        </View>

        <View className="mb-4 rounded-2xl bg-white border border-surface-border p-5">
           <Text className="mb-4 font-bold text-charcoal text-base">მახასიათებლები</Text>
           
           <View className="flex-row items-center border-b border-surface-border pb-3 mb-3">
             <Ionicons name="cube-outline" size={20} color="#475569" className="mr-3"/>
             <View className="flex-1 ml-3">
               <Text className="text-sm text-charcoal-light">ტიპი</Text>
               <Text className="text-base font-medium text-charcoal flex-1">მიკროავტობუსი</Text>
             </View>
           </View>

           <View className="flex-row items-center border-b border-surface-border pb-3 mb-3">
             <Ionicons name="scale-outline" size={20} color="#475569" className="mr-3"/>
             <View className="flex-1 ml-3">
               <Text className="text-sm text-charcoal-light">მაქსიმალური წონა</Text>
               <Text className="text-base font-medium text-charcoal flex-1">2000 კგ</Text>
             </View>
           </View>

           <View className="flex-row items-center">
             <Ionicons name="construct-outline" size={20} color="#475569" className="mr-3"/>
             <View className="flex-1 ml-3">
               <Text className="text-sm text-charcoal-light">წელი</Text>
               <Text className="text-base font-medium text-charcoal flex-1">2018</Text>
             </View>
           </View>
        </View>

        <Pressable className="mb-8 mt-2 flex-row items-center justify-center rounded-2xl border-2 border-surface-border bg-white py-4 active:bg-surface-tertiary">
          <Ionicons name="create-outline" size={20} color="#0F2B5B" />
          <Text className="ml-2 text-base font-bold text-brand-900">მონაცემების რედაქტირება</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
