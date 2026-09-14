import { Pressable, Text, View } from "react-native";

import type { Need } from "../../domain/entities/Need";

type NeedCardProps = {
    need: Need;
    onPress: () => void;
};

export function NeedCard({ need, onPress }: NeedCardProps) {
    const firstItem = need.items[0];

    const progress =
        firstItem && firstItem.quantityNeeded > 0
            ? Math.min(
                  100,
                  Math.round(
                      (firstItem.quantityFulfilled / firstItem.quantityNeeded) *
                          100,
                  ),
              )
            : 0;

    return (
        <Pressable
            onPress={onPress}
            className="rounded-2xl border border-[#eadfca] bg-white p-5"
        >
            <View className="flex-row items-start justify-between gap-3">
                <View className="flex-1">
                    <Text className="text-xs font-bold tracking-widest text-[#b07b00]">
                        {need.category}
                    </Text>

                    <Text className="mt-2 text-lg font-bold text-[#1f2a24]">
                        {need.title}
                    </Text>

                    <Text
                        numberOfLines={2}
                        className="mt-1 text-sm leading-5 text-[#7d7468]"
                    >
                        {need.description}
                    </Text>
                </View>

                <View className="rounded-full bg-[#fff4c9] px-3 py-2">
                    <Text className="text-xs font-bold text-[#7a5b00]">
                        {need.urgency}
                    </Text>
                </View>
            </View>

            {firstItem ? (
                <>
                    <View className="mt-5 h-2 overflow-hidden rounded-full bg-[#f1eadc]">
                        <View
                            className="h-full rounded-full bg-[#d9a900]"
                            style={{
                                width: `${progress}%`,
                            }}
                        />
                    </View>

                    <View className="mt-3 flex-row justify-between">
                        <Text className="text-sm font-semibold text-[#1f2a24]">
                            {firstItem.quantityFulfilled} /{" "}
                            {firstItem.quantityNeeded} {firstItem.name}
                        </Text>

                        <Text className="text-sm text-[#7d7468]">
                            {progress}%
                        </Text>
                    </View>
                </>
            ) : null}

            {need.locationName ? (
                <Text className="mt-3 text-xs text-[#7d7468]">
                    {need.locationName}
                </Text>
            ) : null}
        </Pressable>
    );
}
