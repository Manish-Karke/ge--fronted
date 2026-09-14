import { SafeAreaView } from "react-native-safe-area-context";
import { needFeature } from "../../di/createNeedFeature";
import { useHomeViewModel } from "../viewModels/useHomeViewModel";
import { ActivityIndicator, RefreshControl, ScrollView, Text } from "react-native";
import { View } from "react-native-reanimated/lib/typescript/Animated";
import { NeedCard } from "../components/NeedCard";
import { router } from "expo-router";

export default function HomeScreen() {
    const {
        needs,
        isLoading,
        isRefreshing,
        error,
        refresh,
    } = useHomeViewModel({
        getNeedsUseCase:
            needFeature.getNeedsUseCase,
    });

    return (
        <SafeAreaView
            className="flex-1 bg-[#fffaf0]"
            edges={["top"]}
        >
            <ScrollView
                className="flex-1"
                contentContainerClassName="px-5 pb-10"
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={refresh}
                    />
                }
            >
                <View className="mt-8">
                    <Text className="text-2xl font-bold text-[#1f2a24]">
                        Needs near you
                    </Text>

                    <Text className="mt-1 text-sm text-[#7d7468]">
                        A little support goes a long way
                    </Text>
                </View>

                <View className="mt-4 gap-3">
                    {isLoading ? (
                        <ActivityIndicator />
                    ) : error ? (
                        <Text className="text-red-600">
                            {error}
                        </Text>
                    ) : needs.length === 0 ? (
                        <Text className="text-[#7d7468]">
                            No active needs found.
                        </Text>
                    ) : (
                        needs.map((need) => (
                            <NeedCard
                                key={need.id}
                                need={need}
                                onPress={() =>
                                    router.push({
                                        pathname:
                                            "/(app)/needs/[id]",
                                        params: {
                                            id: need.id,
                                        },
                                    })
                                }
                            />
                        ))
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}