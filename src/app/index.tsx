import SearchBar from '@/components/SeachBar';
import { useLocation } from '@/hooks/useLocation';
import { getWeatherByCoordinates } from '@/service/api';
import { homeStyles } from '@/styles/home.styles';
import { useRouter } from 'expo-router';
import {
	ActivityIndicator,
	Alert,
	ScrollView,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
	const { getCurrentLocation, loading } = useLocation();

	const router = useRouter();

	const handleSearch = (cityName: string) => {
		router.push({
			pathname: '/details',
			params: { cityName },
		});
	};
	const handleLocation = async () => {
		const locationResult = await getCurrentLocation();

		if (!locationResult.success) {
			Alert.alert('Erro', locationResult.error);
		} else {
			const { latitude, longitude } = locationResult.coordinates;
			const weatherResult = await getWeatherByCoordinates(latitude, longitude);

			if (!weatherResult.success) {
				Alert.alert('Erro', weatherResult.error);
			} else {
				router.push({
					pathname: '/details',
					params: { cityName: weatherResult.data.name },
				});
			}
		}
	};

	return (
		<SafeAreaView style={homeStyles.safeArea}>
			<StatusBar barStyle="dark-content" />
			<ScrollView style={homeStyles.container}>
				<View style={homeStyles.header}>
					<Text style={homeStyles.title}>Tempo Certo</Text>
					<Text style={homeStyles.subtitle}>
						Busque o clima em qulquer cidade do mundo!
					</Text>
				</View>
				<SearchBar onSearch={handleSearch} />
				<TouchableOpacity style={homeStyles.gpsButton} onPress={handleLocation}>
					{loading ? (
						<ActivityIndicator size={'small'} color={'#ffff'} />
					) : (
						<Text style={homeStyles.gpsButtonText}> Usar Minha localização</Text>
					)}
				</TouchableOpacity>
				<View style={homeStyles.emptyContainer}>
					<Text style={homeStyles.emptyText}>
						Digite o nome da cidade para obter a previsão do tempo.
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
