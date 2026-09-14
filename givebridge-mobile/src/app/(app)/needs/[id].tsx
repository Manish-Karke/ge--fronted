import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View } from "react-native";

export default function NeedDetailsScreen() {
	const { id } = useLocalSearchParams<{ id: string }>();

	return (
		<SafeAreaView className="flex-1 bg-[#fffaf0]">
			<View className="flex-1 items-center justify-center px-5">
				<Text className="text-2xl font-bold text-[#1f2a24]">
					Need details
				</Text>
				<Text className="mt-2 text-[#7d7468]">Need ID: {id}</Text>
			</View>
		</SafeAreaView>
	);
}
