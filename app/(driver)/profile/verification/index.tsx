import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';

// Verification Statuses: 'unsubmitted' | 'pending' | 'approved' | 'rejected'
type VerificationStatus = 'unsubmitted' | 'pending' | 'approved' | 'rejected';

// Mock simple state in memory for this demo session
let mockVerificationState: Record<string, VerificationStatus> = {
  id: 'approved',
  license: 'unsubmitted',
  vehicle_reg: 'unsubmitted',
  insurance: 'unsubmitted', // optional
  vehicle_photos: 'unsubmitted',
  vehicle_info: 'unsubmitted',
};

const STATUS_CONFIG = {
  unsubmitted: { label: 'არ არის წარდგენილი', color: 'text-charcoal-lighter', bg: 'bg-surface-border', icon: 'cloud-upload' },
  pending: { label: 'განხილვის მოლოდინში', color: 'text-warning-dark', bg: 'bg-warning-light', icon: 'time' },
  approved: { label: 'დადასტურებული', color: 'text-success-dark', bg: 'bg-success-light', icon: 'checkmark-circle' },
  rejected: { label: 'უარყოფილი', color: 'text-danger-dark', bg: 'bg-danger-light', icon: 'close-circle' },
};

export default function VerificationOverviewScreen() {
  const insets = useSafeAreaInsets();
  
  // Force re-render when coming back to screen
  const [state, setState] = useState(mockVerificationState);

  useFocusEffect(
    useCallback(() => {
      setState({ ...mockVerificationState });
    }, [])
  );

  const isAllRequiredSubmitted = 
    ['id', 'license', 'vehicle_reg', 'vehicle_photos', 'vehicle_info'].every(
      k => state[k] === 'pending' || state[k] === 'approved'
    );

  const getOverallStatus = (): VerificationStatus => {
    const values = Object.values(state);
    if (values.includes('rejected')) return 'rejected';
    if (values.some(v => v === 'unsubmitted' && v !== state.insurance)) return 'unsubmitted';
    if (values.some(v => v === 'pending')) return 'pending';
    return 'approved';
  };

  const overallStatus = getOverallStatus();
  const overallConfig = STATUS_CONFIG[overallStatus];

  const renderDocumentItem = (key: string, title: string, subtitle: string, type: 'upload' | 'form' = 'upload') => {
    const status = state[key];
    const config = STATUS_CONFIG[status];
    const isOptional = key === 'insurance';

    return (
      <Pressable
        onPress={() => {
          if (type === 'upload') {
            router.push(`/(driver)/profile/verification/upload?type=${key}&title=${encodeURIComponent(title)}`);
          } else {
            router.push(`/(driver)/profile/verification/vehicle`);
          }
        }}
        className="bg-white border border-surface-border rounded-2xl p-4 mb-3 flex-row items-center active:bg-surface-tertiary"
      >
        <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${status === 'approved' ? 'bg-success-50' : 'bg-surface-secondary'}`}>
           <Ionicons name={status === 'approved' ? 'shield-checkmark' : 'document-text'} size={24} color={status === 'approved' ? '#10B981' : '#475569'} />
        </View>
        <View className="flex-1">
           <View className="flex-row items-center">
              <Text className="text-base font-bold text-charcoal">{title}</Text>
              {isOptional && (
                <View className="ml-2 bg-charcoal-lighter/10 px-2 py-0.5 rounded">
                  <Text className="text-[10px] font-bold text-charcoal-light">არასავალდებულო</Text>
                </View>
              )}
           </View>
           <Text className="text-xs text-charcoal-lighter mt-0.5">{subtitle}</Text>
        </View>
        <View className="items-end ml-2">
           <View className={`${config.bg} px-2.5 py-1 rounded-lg mb-1`}>
              <Text className={`text-[10px] font-bold ${config.color}`}>{config.label}</Text>
           </View>
           <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
        </View>
      </Pressable>
    );
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="flex-row items-center border-b border-surface-border bg-white px-4 pb-4 z-10 shadow-sm"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal">ანგარიშის ვერიფიკაცია</Text>
      </View>

      <ScrollView className="flex-1 px-4 pt-4 pb-32" showsVerticalScrollIndicator={false}>
        {/* Overall Status Banner */}
        <View className={`mb-6 rounded-3xl p-6 border ${overallStatus === 'approved' ? 'bg-success-50 border-success-200' : overallStatus === 'pending' ? 'bg-warning-light border-warning' : 'bg-brand-900 border-brand-900'}`}>
           <View className="flex-row items-center mb-2">
             <Ionicons name={overallConfig.icon as any} size={24} color={overallStatus === 'approved' ? '#059669' : overallStatus === 'pending' ? '#B45309' : '#FFFFFF'} />
             <Text className={`ml-2 text-base font-bold uppercase tracking-wider ${overallStatus === 'approved' ? 'text-success-dark' : overallStatus === 'pending' ? 'text-warning-dark' : 'text-brand-200'}`}>
               სტატუსი: {overallConfig.label}
             </Text>
           </View>
           <Text className={`text-sm leading-5 mt-1 relative z-10 ${overallStatus === 'approved' ? 'text-success-dark' : overallStatus === 'pending' ? 'text-warning-dark' : 'text-white'}`}>
             {overallStatus === 'unsubmitted' 
                ? 'ჩვენი პლატფორმით სარგებლობისთვის და შეკვეთების მისაღებად აუცილებელია ქვემოთ მოცემული დოკუმენტების ატვირთვა.' 
                : overallStatus === 'pending'
                ? 'თქვენი დოკუმენტები რევიუზეა. დადასტურებას შესაძლოა დასჭირდეს 1-2 სამუშაო დღე.'
                : 'თქვენი ანგარიში წარმატებით დამოწმდა. შეგიძლიათ სრულყოფილად გამოიყენოთ აპლიკაცია.'
             }
           </Text>
        </View>

        <Text className="text-lg font-bold text-charcoal mb-4 ml-1">მთავარი დოკუმენტები</Text>
        
        {renderDocumentItem('id', 'პირადობის მოწმობა', 'წინა და უკანა მხარე')}
        {renderDocumentItem('license', 'მართვის მოწმობა', 'მოქმედი მართვის მოწმობა')}
        
        <Text className="text-lg font-bold text-charcoal mt-4 mb-4 ml-1">ავტომობილი</Text>
        
        {renderDocumentItem('vehicle_info', 'ავტომობილის მონაცემები', 'მარკა, მოდელი, სარეგისტრაციო ნომერი', 'form')}
        {renderDocumentItem('vehicle_reg', 'რეგისტრაციის დოკუმენტი', 'ტექ-პასპორტის ორივე მხარე')}
        {renderDocumentItem('vehicle_photos', 'ავტომობილის ფოტოები', 'გარე და შიდა ხედი')}
        {renderDocumentItem('insurance', 'დაზღვევის პოლისი', 'მოქმედი დაზღვევის ასლი')}

        <View className="h-8" />
      </ScrollView>

      {/* Submit Action */}
      <View 
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-surface-border px-6 pt-4 pb-6 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-20"
        style={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        <Pressable
          disabled={!isAllRequiredSubmitted || overallStatus === 'pending' || overallStatus === 'approved'}
          onPress={() => {
            // Mock submit
            mockVerificationState = {
               ...mockVerificationState,
               license: mockVerificationState.license === 'unsubmitted' ? 'pending' : mockVerificationState.license,
               vehicle_reg: mockVerificationState.vehicle_reg === 'unsubmitted' ? 'pending' : mockVerificationState.vehicle_reg,
               vehicle_photos: mockVerificationState.vehicle_photos === 'unsubmitted' ? 'pending' : mockVerificationState.vehicle_photos,
               vehicle_info: mockVerificationState.vehicle_info === 'unsubmitted' ? 'pending' : mockVerificationState.vehicle_info,
            };
            setState({...mockVerificationState});
          }}
          className={`h-14 items-center justify-center rounded-2xl flex-row shadow-sm ${
            !isAllRequiredSubmitted || overallStatus === 'pending' || overallStatus === 'approved'
              ? 'bg-surface-tertiary'
              : 'bg-brand-900 active:bg-brand-800'
          }`}
        >
          <Ionicons name="send" size={18} color={!isAllRequiredSubmitted || overallStatus === 'pending' || overallStatus === 'approved' ? '#94A3B8' : '#FFFFFF'} className="mr-2" style={{ marginRight: 8 }} />
          <Text className={`text-base font-bold ${
            !isAllRequiredSubmitted || overallStatus === 'pending' || overallStatus === 'approved' ? 'text-charcoal-lighter' : 'text-white'
          }`}>
            სარევიზიოდ გაგზავნა
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

// Function to expose changing the mock, useful for the upload screens
export const updateMockVerificationState = (key: string, status: VerificationStatus) => {
  mockVerificationState[key] = status;
};
