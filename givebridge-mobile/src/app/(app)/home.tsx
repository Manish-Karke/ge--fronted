import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
    .format(new Date())
    .toUpperCase();

  return (
    <SafeAreaView className="flex-1 bg-[#fffaf0]" edges={['top']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-10"
        showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between pt-4">
          <View>
            <Text className="text-sm font-medium text-[#7d7468]">{today}</Text>
            <Text className="mt-1 text-3xl font-bold tracking-tight text-[#1f2a24]">Good morning</Text>
          </View>
          <Pressable
            accessibilityLabel="Open your profile"
            className="h-12 w-12 items-center justify-center rounded-full bg-[#1f2a24]"
            onPress={() => router.push('/(app)/profile')}>
            <Text className="text-base font-bold text-[#f7c948]">AM</Text>
          </Pressable>
        </View>

        <View className="mt-6 rounded-2xl border border-[#eadfca] bg-white p-4">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-xs font-bold uppercase tracking-widest text-[#b07b00]">Your Bridge balance</Text>
              <View className="mt-2 flex-row items-baseline">
                <Text className="text-3xl font-bold text-[#1f2a24]">1,280</Text>
                <Text className="ml-2 text-sm font-semibold text-[#7d7468]">coins</Text>
              </View>
            </View>
            <View className="items-end">
              <Text className="text-sm font-bold text-[#1f2a24]">420 points</Text>
              <Text className="mt-1 text-xs text-[#7d7468]">Community level 3</Text>
            </View>
          </View>
          <View className="mt-4 h-2 overflow-hidden rounded-full bg-[#f1eadc]">
            <View className="h-full w-[72%] rounded-full bg-[#f7c948]" />
          </View>
          <View className="mt-2 flex-row justify-between">
            <Text className="text-xs text-[#7d7468]">Keep helping to level up</Text>
            <Text className="text-xs font-semibold text-[#6f5b2a]">72%</Text>
          </View>
        </View>

        <View className="mt-7 overflow-hidden rounded-[28px] bg-[#1f2a24] p-6">
          <View className="absolute -right-8 -top-10 h-36 w-36 rounded-full border-[18px] border-[#f7c948] opacity-80" />
          <Text className="text-sm font-semibold uppercase tracking-widest text-[#f7c948]">Your bridge to community</Text>
          <Text className="mt-3 max-w-[290px] text-3xl font-bold leading-9 text-white">
            Find a way to help, or ask for support.
          </Text>
          <Text className="mt-3 max-w-[290px] text-base leading-6 text-[#d8ded8]">
            Real people, practical needs, and support that starts close to home.
          </Text>
          <View className="mt-6 flex-row gap-3">
            <Pressable
              className="flex-1 items-center rounded-full bg-[#f7c948] px-4 py-3"
              onPress={() => router.push('/(app)/my-needs')}>
              <Text className="font-bold text-[#1f2a24]">Browse needs</Text>
            </Pressable>
            <Pressable
              className="flex-1 items-center rounded-full border border-[#aeb8a8] px-4 py-3"
              onPress={() => router.push('/(app)/create-need')}>
              <Text className="font-bold text-white">Ask for help</Text>
            </Pressable>
          </View>
        </View>

        <View className="mt-8 flex-row items-end justify-between">
          <View>
            <Text className="text-2xl font-bold text-[#1f2a24]">Your impact</Text>
            <Text className="mt-1 text-sm text-[#7d7468]">Every contribution counts</Text>
          </View>
          <Pressable onPress={() => router.push('/(app)/contributions')}>
            <Text className="font-semibold text-[#b07b00]">See all</Text>
          </Pressable>
        </View>

        <View className="mt-4 flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-[#f7c948] p-4">
            <Text className="text-3xl font-bold text-[#1f2a24]">12</Text>
            <Text className="mt-1 text-sm font-medium text-[#5d4d18]">people helped</Text>
          </View>
          <View className="flex-1 rounded-2xl border border-[#eadfca] bg-white p-4">
            <Text className="text-3xl font-bold text-[#1f2a24]">$340</Text>
            <Text className="mt-1 text-sm font-medium text-[#7d7468]">given this year</Text>
          </View>
        </View>

        <View className="mt-8 flex-row items-end justify-between">
          <View>
            <Text className="text-2xl font-bold text-[#1f2a24]">Needs near you</Text>
            <Text className="mt-1 text-sm text-[#7d7468]">A little support goes a long way</Text>
          </View>
          <Pressable onPress={() => router.push('/(app)/my-needs')}>
            <Text className="font-semibold text-[#b07b00]">View more</Text>
          </Pressable>
        </View>

        <View className="mt-4 gap-3">
          <NeedCard
            category="ESSENTIALS"
            title="A warm meal for the weekend"
            detail="Riverside Community Kitchen"
            amount="$18 needed"
          />
          <NeedCard
            category="EDUCATION"
            title="School supplies for Maya"
            detail="Northside Family Center"
            amount="$42 needed"
          />
        </View>

        <Pressable
          className="mt-6 items-center rounded-2xl border-2 border-dashed border-[#d9cdb7] py-4"
          onPress={() => router.push('/(app)/create-need')}>
          <Text className="font-semibold text-[#6f5b2a]">+ Share a need in your community</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

type NeedCardProps = {
  category: string;
  title: string;
  detail: string;
  amount: string;
};

function NeedCard({ category, title, detail, amount }: NeedCardProps) {
  return (
    <Pressable className="rounded-2xl border border-[#eadfca] bg-white p-4" onPress={() => router.push('/(app)/my-needs')}>
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-xs font-bold tracking-widest text-[#b07b00]">{category}</Text>
          <Text className="mt-2 text-lg font-bold text-[#1f2a24]">{title}</Text>
          <Text className="mt-1 text-sm text-[#7d7468]">{detail}</Text>
        </View>
        <View className="rounded-full bg-[#fff4c9] px-3 py-2">
          <Text className="text-xs font-bold text-[#7a5b00]">{amount}</Text>
        </View>
      </View>
    </Pressable>
  );
}