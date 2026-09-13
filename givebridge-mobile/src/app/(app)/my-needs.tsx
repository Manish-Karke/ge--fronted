import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyNeedsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#fffaf0]" edges={['top']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-10"
        showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between pt-4">
          <View>
            <Text className="text-sm font-medium uppercase tracking-widest text-[#7d7468]">Your requests</Text>
            <Text className="mt-1 text-3xl font-bold tracking-tight text-[#1f2a24]">My needs</Text>
          </View>
          <Pressable
            accessibilityLabel="Create a new need"
            className="h-12 w-12 items-center justify-center rounded-full bg-[#f7c948]"
            onPress={() => router.push('/(app)/create-need')}>
            <Text className="text-2xl font-medium text-[#1f2a24]">+</Text>
          </Pressable>
        </View>

        <View className="mt-7 rounded-[26px] bg-[#1f2a24] p-6">
          <View className="flex-row items-end justify-between">
            <View>
              <Text className="text-sm font-semibold uppercase tracking-widest text-[#f7c948]">Community support</Text>
              <Text className="mt-3 text-4xl font-bold text-white">2 active</Text>
              <Text className="mt-1 text-sm text-[#d8ded8]">needs receiving support</Text>
            </View>
            <View className="h-16 w-16 items-center justify-center rounded-full border-4 border-[#f7c948]">
              <Text className="text-lg font-bold text-[#f7c948]">68%</Text>
            </View>
          </View>
          <View className="mt-6 h-2 overflow-hidden rounded-full bg-[#445048]">
            <View className="h-full w-[68%] rounded-full bg-[#f7c948]" />
          </View>
          <Text className="mt-3 text-sm text-[#d8ded8]">Your requests are making progress.</Text>
        </View>

        <View className="mt-8 flex-row items-end justify-between">
          <View>
            <Text className="text-2xl font-bold text-[#1f2a24]">Active needs</Text>
            <Text className="mt-1 text-sm text-[#7d7468]">Keep your community in the loop</Text>
          </View>
          <Text className="text-sm font-semibold text-[#b07b00]">2 requests</Text>
        </View>

        <View className="mt-4 gap-4">
          <NeedRequestCard
            category="ESSENTIALS"
            title="Help with groceries this week"
            detail="Posted 2 days ago"
            raised="$75"
            target="$120"
            progress="62%"
          />
          <NeedRequestCard
            category="TRANSPORT"
            title="Rides to medical appointments"
            detail="Posted 5 days ago"
            raised="3 rides"
            target="5 rides"
            progress="60%"
          />
        </View>

        <Pressable
          className="mt-6 rounded-2xl bg-[#f7c948] px-5 py-4"
          onPress={() => router.push('/(app)/create-need')}>
          <Text className="text-center font-bold text-[#1f2a24]">Create a new need</Text>
        </Pressable>

        <View className="mt-8 rounded-2xl border border-[#eadfca] bg-white p-5">
          <Text className="text-base font-bold text-[#1f2a24]">Your privacy matters</Text>
          <Text className="mt-2 text-sm leading-5 text-[#7d7468]">
            You control what you share. Update or close a request whenever your situation changes.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type NeedRequestCardProps = {
  category: string;
  title: string;
  detail: string;
  raised: string;
  target: string;
  progress: `${number}%`;
};

function NeedRequestCard({ category, title, detail, raised, target, progress }: NeedRequestCardProps) {
  return (
    <View className="rounded-2xl border border-[#eadfca] bg-white p-5">
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-xs font-bold tracking-widest text-[#b07b00]">{category}</Text>
          <Text className="mt-2 text-lg font-bold text-[#1f2a24]">{title}</Text>
          <Text className="mt-1 text-sm text-[#7d7468]">{detail}</Text>
        </View>
        <View className="rounded-full bg-[#fff4c9] px-3 py-2">
          <Text className="text-xs font-bold text-[#7a5b00]">ACTIVE</Text>
        </View>
      </View>
      <View className="mt-5 h-2 overflow-hidden rounded-full bg-[#f1eadc]">
        <View className="h-full rounded-full bg-[#d9a900]" style={{ width: progress }} />
      </View>
      <View className="mt-3 flex-row justify-between">
        <Text className="text-sm font-semibold text-[#1f2a24]">{raised} received</Text>
        <Text className="text-sm text-[#7d7468]">of {target}</Text>
      </View>
      <Pressable className="mt-4 border-t border-[#f1eadc] pt-3" onPress={() => router.push('/(app)/create-need')}>
        <Text className="text-center text-sm font-semibold text-[#6f5b2a]">Manage request</Text>
      </Pressable>
    </View>
  );
}