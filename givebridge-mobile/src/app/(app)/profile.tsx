import { router } from 'expo-router';
import { scaleLinear } from 'd3-scale';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { createAuthFeature } from '@/features/auth/di/createAuthFeature';
import type { AuthUser } from '@/features/auth/domain/entities/AuthUser';

const fallbackUser: AuthUser = {
  id: 'local-user',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  createdAt: '2026-01-14T00:00:00.000Z',
  updatedAt: '2026-01-14T00:00:00.000Z',
};

const helpActivity = [
  { month: 'Apr', value: 3 },
  { month: 'May', value: 5 },
  { month: 'Jun', value: 4 },
  { month: 'Jul', value: 8 },
  { month: 'Aug', value: 6 },
  { month: 'Sep', value: 10 },
];

export default function ProfileScreen() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const { getCurrentUserUseCase } = createAuthFeature();

    getCurrentUserUseCase
      .execute()
      .then((currentUser) => {
        if (isMounted) setUser(currentUser);
      })
      .catch(() => {
        if (isMounted) setUser(fallbackUser);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await createAuthFeature().logoutUseCase.execute();
    } finally {
      router.replace('/(auth)/login');
    }
  };

  const displayUser = user ?? fallbackUser;
  const initials = displayUser.name
    .split(' ')
    .map((namePart) => namePart[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <SafeAreaView className="flex-1 bg-[#fffaf0]" edges={['top']}>
      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-10" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center pt-4">
          <Pressable
            accessibilityLabel="Go back"
            className="mr-4 h-10 w-10 items-center justify-center rounded-full bg-white"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/(app)/home'))}>
            <Text className="text-2xl text-[#1f2a24]">‹</Text>
          </Pressable>
          <View>
            <Text className="text-sm font-medium uppercase tracking-widest text-[#7d7468]">Account</Text>
            <Text className="mt-1 text-3xl font-bold tracking-tight text-[#1f2a24]">My profile</Text>
          </View>
        </View>

        <View className="mt-7 items-center rounded-[28px] bg-[#1f2a24] px-5 py-7">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-[#f7c948]">
            <Text className="text-3xl font-bold text-[#1f2a24]">{initials}</Text>
          </View>
          {isLoading ? <ActivityIndicator className="mt-4" color="#f7c948" /> : null}
          <Text className="mt-4 text-2xl font-bold text-white">{displayUser.name}</Text>
          <Text className="mt-1 text-sm text-[#d8ded8]">{displayUser.email}</Text>
          <View className="mt-4 rounded-full bg-[#36443a] px-4 py-2">
            <Text className="text-xs font-bold uppercase tracking-widest text-[#f7c948]">Community level 3</Text>
          </View>
        </View>

        <Text className="mt-8 text-2xl font-bold text-[#1f2a24]">Your details</Text>
        <View className="mt-4 overflow-hidden rounded-2xl border border-[#eadfca] bg-white">
          <DetailRow label="Full name" value={displayUser.name} />
          <DetailRow label="Email address" value={displayUser.email} />
          <DetailRow label="Member since" value={formatMemberDate(displayUser.createdAt)} />
        </View>

        <Text className="mt-8 text-2xl font-bold text-[#1f2a24]">Your community progress</Text>
        <View className="mt-4 flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-[#f7c948] p-4">
            <Text className="text-2xl font-bold text-[#1f2a24]">1,280</Text>
            <Text className="mt-1 text-sm font-medium text-[#5d4d18]">Bridge coins</Text>
          </View>
          <View className="flex-1 rounded-2xl border border-[#eadfca] bg-white p-4">
            <Text className="text-2xl font-bold text-[#1f2a24]">420</Text>
            <Text className="mt-1 text-sm font-medium text-[#7d7468]">Community points</Text>
          </View>
        </View>

        <View className="mt-8 rounded-2xl border border-[#eadfca] bg-white p-5">
          <View className="flex-row items-end justify-between">
            <View>
              <Text className="text-xl font-bold text-[#1f2a24]">Help done</Text>
              <Text className="mt-1 text-sm text-[#7d7468]">People supported each month</Text>
            </View>
            <Text className="text-sm font-bold text-[#b07b00]">36 total</Text>
          </View>
          <HelpActivityChart />
        </View>

        <Pressable
          className="mt-8 rounded-2xl border border-[#d9cdb7] bg-white py-4"
          disabled={isLoggingOut}
          onPress={handleLogout}>
          {isLoggingOut ? <ActivityIndicator color="#1f2a24" /> : <Text className="text-center font-bold text-[#8a4435]">Sign out</Text>}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function HelpActivityChart() {
  const maxValue = Math.max(...helpActivity.map((item) => item.value));
  const barHeight = scaleLinear().domain([0, maxValue]).range([16, 132]);

  return (
    <View className="mt-6">
      <View className="h-[156px] flex-row items-end justify-between gap-2 border-b border-[#eadfca]">
        {helpActivity.map((item, index) => (
          <View key={item.month} className="flex-1 items-center justify-end">
            <Text className="mb-2 text-xs font-bold text-[#6f5b2a]">{item.value}</Text>
            <View
              className={`w-full rounded-t-xl ${index === helpActivity.length - 1 ? 'bg-[#1f2a24]' : 'bg-[#f7c948]'}`}
              style={{ height: barHeight(item.value) }}
            />
          </View>
        ))}
      </View>
      <View className="mt-2 flex-row justify-between">
        {helpActivity.map((item) => (
          <Text key={item.month} className="flex-1 text-center text-xs text-[#948978]">
            {item.month}
          </Text>
        ))}
      </View>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between border-b border-[#f1eadc] px-4 py-4 last:border-b-0">
      <Text className="text-sm text-[#7d7468]">{label}</Text>
      <Text className="max-w-[60%] text-right text-sm font-semibold text-[#1f2a24]">{value}</Text>
    </View>
  );
}

function formatMemberDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(value));
}