import { createAuthFeature } from "@/features/auth/di/createAuthFeature";
import { useLoginViewModel } from "@/features/auth/presentation/viewModels/useLoginViewModel";
import { router } from "expo-router";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
    const {
        email,
        password,
        setEmail,
        setPassword,
        isLoading,
        error,
        canSubmit,
        login,
    } = useLoginViewModel({
        loginUseCase: createAuthFeature().loginUseCase,
    });
    const handleLogin = async () => {
        const session = await login();

        if (!session) {
            return;
        }

        router.replace("/(app)/home");
    };

    return (
        <SafeAreaView className="flex-1 bg-yellow-100">
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                className="flex-1"
            >
                <View className="flex-1 justify-center px-6">
                    <View className="mb-10">
                        <Text className="text-4xl font-bold text-gray-900">
                            GiveBridge
                        </Text>

                        <Text className="mt-2 text-base text-gray-500">
                            Sign in to continue helping your community.
                        </Text>
                    </View>
  <View className="gap-5">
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
                                placeholder="Enter your password"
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
                            onPress={handleLogin}
                            disabled={!canSubmit}
                            className={`items-center rounded-xl py-4 ${
                                canSubmit
                                    ? "bg-blue-600"
                                    : "bg-blue-300"
                            }`}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#ffffff" />
                            ) : (
                                <Text className="text-base font-semibold text-white">
                                    Sign In
                                </Text>
                            )}
                        </Pressable>
                    </View>

                    <View className="mt-8 flex-row items-center justify-center">
                        <Text className="text-gray-500">
                            Don't have an account?
                        </Text>

                        <Pressable
                            onPress={() =>
                                router.push("/register")
                            }
                            disabled={isLoading}
                        >
                            <Text className="ml-1 font-semibold text-blue-600">
                                Register
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}