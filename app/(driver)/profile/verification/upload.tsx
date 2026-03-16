import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { updateMockVerificationState } from './index';

export default function DocumentUploadScreen() {
  const insets = useSafeAreaInsets();
  const { type, title } = useLocalSearchParams<{ type: string; title: string }>();
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedRef, setUploadedRef] = useState(false);

  const decodedTitle = title ? decodeURIComponent(title) : 'დოკუმენტის ატვირთვა';

  const handleUploadFake = () => {
    if (uploadedRef) {
       // Remove
       setUploadedRef(false);
       updateMockVerificationState(type as string, 'unsubmitted');
       return;
    }
    
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadedRef(true);
    }, 1200);
  };

  const handleSave = () => {
    if (uploadedRef) {
      updateMockVerificationState(type as string, 'pending');
    }
    router.back();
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
        <Text className="text-lg font-bold text-charcoal flex-1" numberOfLines={1}>{decodedTitle}</Text>
      </View>

      <ScrollView className="flex-1 px-4 pt-6" showsVerticalScrollIndicator={false}>
         <View className="bg-brand-50 rounded-2xl p-5 mb-6 border border-brand-100 flex-row">
            <Ionicons name="information-circle" size={22} color="#0F2B5B" />
            <Text className="ml-3 text-sm text-brand-900 leading-5 flex-1 line-clamp-2">
               გთხოვთ ატვირთოთ დოკუმენტის ნათელი და მკაფიო ფოტო. დარწმუნდით რომ ტექსტი სრულად იკითხება და ოთხივე კუთხე ჩანს კადრში.
            </Text>
         </View>

         <View className="mb-4">
            <Text className="text-sm font-bold text-charcoal mb-3 ml-1">ატვირთეთ ფაილი</Text>
            
            <Pressable 
              onPress={handleUploadFake}
              className={`border-2 border-dashed rounded-3xl p-8 items-center justify-center bg-white ${
                 uploadedRef ? 'border-success bg-success-50/30' : 'border-surface-border active:bg-surface-tertiary'
              }`}
            >
               {isUploading ? (
                 <View className="py-6 items-center">
                    <ActivityIndicator size="large" color="#0F2B5B" />
                    <Text className="mt-4 text-sm font-bold text-charcoal">იტვირთება მონაცემები...</Text>
                 </View>
               ) : uploadedRef ? (
                 <View className="items-center py-2">
                    <View className="w-16 h-16 bg-success-100 rounded-full items-center justify-center mb-3">
                       <Ionicons name="checkmark-circle" size={32} color="#059669" />
                    </View>
                    <Text className="text-base font-bold text-success-dark">დოკუმენტი ატვირთულია</Text>
                    <Text className="text-sm text-success-dark/70 mt-1">დააჭირეთ წასაშლელად და თავიდან ასატვირთად</Text>
                 </View>
               ) : (
                 <View className="items-center py-4">
                    <View className="w-16 h-16 bg-surface-secondary rounded-full items-center justify-center mb-4">
                       <Ionicons name="cloud-upload-outline" size={32} color="#0F2B5B" />
                    </View>
                    <Text className="text-base font-bold text-charcoal mb-1">დააჭირეთ ასატვირთად</Text>
                    <Text className="text-xs text-charcoal-lighter text-center">მხარდაჭერილი ფორმატები: JPG, PNG, PDF{'\n'}მაქსიმალური ზომა: 10MB</Text>
                 </View>
               )}
            </Pressable>
         </View>
      </ScrollView>

      <View 
        className="bg-white border-t border-surface-border px-6 pt-4 pb-6 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]"
        style={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        <Pressable
          disabled={!uploadedRef}
          onPress={handleSave}
          className={`h-14 items-center justify-center rounded-2xl flex-row shadow-sm ${
            uploadedRef ? 'bg-brand-900 active:bg-brand-800' : 'bg-surface-tertiary'
          }`}
        >
          <Text className={`text-base font-bold ${uploadedRef ? 'text-white' : 'text-charcoal-lighter'}`}>
            შენახვა და გაგრძელება
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
