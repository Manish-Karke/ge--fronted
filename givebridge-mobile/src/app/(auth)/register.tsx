import { router } from "expo-router";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    Text,
    TextInput,
    View,
} from "react-native";

import { useRegisterViewModel } from "@/features/auth/presentation/viewModels/useRegisterViewModel";
import { createAuthFeature } from "@/features/auth/di/createAuthFeature";

export default function RegisterScreen() {
    const {
        name,
        email,
        password,

        setName,
        setEmail,
        setPassword,

        isLoading,
        error,
        canSubmit,

        register,
    } = useRegisterViewModel({
        registerUseCase:
            createAuthFeature().registerUseCase,
    });

    const handleRegister = async () => {
        const session =
            await register();

        if (!session) {
            return;
        }

        router.replace("/home");
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <KeyboardAvoidingView
                behavior={
                    Platform.OS === "ios"
                        ? "padding"
                        : undefined
                }
                className="flex-1"
            >
                <View className="flex-1 justify-center px-6">
                    <View className="mb-8">
                        <Text className="text-4xl font-bold text-gray-900">
                            Create Account
                        </Text>

                        <Text className="mt-2 text-base text-gray-500">
                            Join GiveBridge and start making a difference.
                        </Text>
                    </View>

                    <View className="gap-5">
                        <View>
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Name
                            </Text>

                            <TextInput
                                value={name}
                                onChangeText={setName}
                                placeholder="Your name"
                                autoCapitalize="words"
                                editable={!isLoading}
                                className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-4 text-base text-gray-900"
                            />
                        </View>

                        <View>
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Email
                            </Text>

                            <TextInput
                                value={email}
                                onChangeText={setEmail}
                                placeholder="you@example.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                                editable={!isLoading}
                                className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-4 text-base text-gray-900"
                            />
                        </View>

                        <View>
                            <Text className="mb-2 text-sm font-medium text-gray-700">
                                Password
                            </Text>

                            <TextInput
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Minimum 8 characters"
                                secureTextEntry
                                autoCapitalize="none"
                                editable={!isLoading}
                                className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-4 text-base text-gray-900"
                            />
                        </View>

                        {error ? (
                            <View className="rounded-lg bg-red-50 px-4 py-3">
                                <Text className="text-sm text-red-600">
                                    {error}
                                </Text>
                            </View>
                        ) : null}

                        <Pressable
                            onPress={handleRegister}
                            disabled={!canSubmit}
                            className={`items-center rounded-xl py-4 ${
                                canSubmit
                                    ? "bg-blue-600"
                                    : "bg-blue-300"
                            }`}
                        >
                            {isLoading ? (
                                <ActivityIndicator
                                    color="#ffffff"
                                />
                            ) : (
                                <Text className="text-base font-semibold text-white">
                                    Create Account
                                </Text>
                            )}
                        </Pressable>
                    </View>

                    <View className="mt-8 flex-row items-center justify-center">
                        <Text className="text-gray-500">
                            Already have an account?
                        </Text>

                        <Pressable
                            disabled={isLoading}
                            onPress={() =>
                                router.replace(
                                    "/login",
                                )
                            }
                        >
                            <Text className="ml-1 font-semibold text-blue-600">
                                Sign In
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}