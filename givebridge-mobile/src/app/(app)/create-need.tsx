import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateNeedScreen() {
  const [category, setCategory] = useState('Essentials');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const canSubmit = title.trim().length > 0 && description.trim().length > 0;

  if (isSubmitted) {
    return (
      <SafeAreaView className="flex-1 bg-[#fffaf0]" edges={['top']}>
        <View className="flex-1 items-center justify-center px-6">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#f7c948]">
            <Text className="text-4xl font-bold text-[#1f2a24]">✓</Text>
          </View>
          <Text className="mt-6 text-center text-3xl font-bold text-[#1f2a24]">Your need is ready</Text>
          <Text className="mt-3 max-w-[320px] text-center text-base leading-6 text-[#7d7468]">
            Your request has been saved as a draft. You can review it before sharing it with the community.
          </Text>
          <Pressable className="mt-8 w-full rounded-2xl bg-[#1f2a24] py-4" onPress={() => router.replace('/(app)/my-needs')}>
            <Text className="text-center font-bold text-white">Go to my needs</Text>
          </Pressable>
          <Pressable className="mt-4 py-3" onPress={() => setIsSubmitted(false)}>
            <Text className="font-semibold text-[#6f5b2a]">Keep editing</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#fffaf0]" edges={['top']}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-5 pb-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="flex-row items-center pt-4">
            <Pressable
              accessibilityLabel="Go back"
              className="mr-4 h-10 w-10 items-center justify-center rounded-full bg-white"
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/(app)/home'))}>
              <Text className="text-2xl text-[#1f2a24]">‹</Text>
            </Pressable>
            <View>
              <Text className="text-sm font-medium uppercase tracking-widest text-[#7d7468]">Community support</Text>
              <Text className="mt-1 text-3xl font-bold tracking-tight text-[#1f2a24]">Create a need</Text>
            </View>
          </View>

          <View className="mt-7 rounded-2xl border border-[#eadfca] bg-white p-5">
            <Text className="text-base font-bold text-[#1f2a24]">A clear request gets better support</Text>
            <Text className="mt-2 text-sm leading-5 text-[#7d7468]">
              Share only what you are comfortable making public. You can update this request later.
            </Text>
          </View>

          <View className="mt-7 gap-6">
            <View>
              <Text className="mb-2 text-sm font-bold text-[#1f2a24]">What kind of support do you need?</Text>
              <View className="flex-row flex-wrap gap-2">
                {['Essentials', 'Education', 'Transport', 'Other'].map((option) => (
                  <Pressable
                    key={option}
                    className={`rounded-full px-4 py-3 ${category === option ? 'bg-[#1f2a24]' : 'border border-[#dfd2bc] bg-white'}`}
                    onPress={() => setCategory(option)}>
                    <Text className={`text-sm font-semibold ${category === option ? 'text-[#f7c948]' : 'text-[#6f6252]'}`}>
                      {option}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <FieldLabel label="Give your need a title">
              <TextInput
                autoCapitalize="sentences"
                maxLength={70}
                onChangeText={setTitle}
                placeholder="Example: Groceries for this week"
                placeholderTextColor="#aaa092"
                value={title}
                className="rounded-2xl border border-[#dfd2bc] bg-white px-4 py-4 text-base text-[#1f2a24]"
              />
            </FieldLabel>

            <FieldLabel label="Tell your community what is happening">
              <TextInput
                multiline
                numberOfLines={5}
                onChangeText={setDescription}
                placeholder="Share the important details and how people can help..."
                placeholderTextColor="#aaa092"
                textAlignVertical="top"
                value={description}
                className="min-h-[130px] rounded-2xl border border-[#dfd2bc] bg-white px-4 py-4 text-base leading-6 text-[#1f2a24]"
              />
            </FieldLabel>

            <FieldLabel label="How much support would make a difference?" hint="Optional">
              <View className="flex-row items-center rounded-2xl border border-[#dfd2bc] bg-white px-4">
                <Text className="mr-2 text-lg font-bold text-[#7d7468]">$</Text>
                <TextInput
                  keyboardType="decimal-pad"
                  onChangeText={setAmount}
                  placeholder="120"
                  placeholderTextColor="#aaa092"
                  value={amount}
                  className="flex-1 py-4 text-base text-[#1f2a24]"
                />
              </View>
            </FieldLabel>
          </View>

          <View className="mt-8 rounded-2xl bg-[#f5eacb] p-4">
            <Text className="text-sm font-bold text-[#5d4d18]">Preview</Text>
            <Text className="mt-2 text-lg font-bold text-[#1f2a24]">{title || 'Your need title'}</Text>
            <Text className="mt-1 text-sm leading-5 text-[#7d7468]">
              {description || 'Your request details will appear here.'}
            </Text>
          </View>

          <Pressable
            className={`mt-6 rounded-2xl py-4 ${canSubmit ? 'bg-[#1f2a24]' : 'bg-[#c7c1b5]'}`}
            disabled={!canSubmit}
            onPress={() => setIsSubmitted(true)}>
            <Text className="text-center font-bold text-white">Save request</Text>
          </Pressable>
          <Text className="mt-3 text-center text-xs leading-5 text-[#948978]">You can review everything before it is shared.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function FieldLabel({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <View>
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-sm font-bold text-[#1f2a24]">{label}</Text>
        {hint ? <Text className="text-xs text-[#948978]">{hint}</Text> : null}
      </View>
      {children}
    </View>
  );
}