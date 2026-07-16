import WeatherCrad from '@/components/WeatherCard';
import { getCurrentWeather } from '@/service/api';
import { detailsStyles } from '@/styles/details';
import type { WeatherData } from '@/types/weather.ts';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
	ActivityIndicator,
	ScrollView,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Details() {
	const [loading, setLoading] = useState<boolean>(false);
	const [erro, setErro] = useState<string | null>(null);
	const [weatherDatas, setWeastherDatas] = useState<WeatherData | null>(null);

	const router = useRouter();
	const { cityName } = useLocalSearchParams<{ cityName: string }>();
	const getWeatherData = useCallback(async () => {
		setLoading(true);
		setErro(null);

		const result = await getCurrentWeather(cityName as string);
		setLoading(false);

		if (result.success) setWeastherDatas(result.data);
		else {
			setErro(result.error);
		}

		console.log(result);
	}, [cityName]);

	useEffect(() => {
		if (cityName) getWeatherData();
	}, [cityName, getWeatherData]);

	return (
		<SafeAreaView style={detailsStyles.safeArea}>
			<StatusBar barStyle="dark-content" />
			<ScrollView style={detailsStyles.container}>
				<TouchableOpacity style={detailsStyles.backButton}>
					<Text style={detailsStyles.backButtonText} onPress={() => router.back()}>
						{' '}
						← Voltar
					</Text>
				</TouchableOpacity>

				<View style={detailsStyles.header}>
					<Text style={detailsStyles.title}>Clima Atual </Text>
					<Text style={detailsStyles.subtitle}>Buscando:{cityName}</Text>
				</View>

				{loading && (
					<View style={detailsStyles.loadingContainer}>
						<ActivityIndicator size="large" color="#ff7300" />
						<Text style={detailsStyles.loadingText}>Carregando...</Text>
					</View>
				)}
				{!loading && erro && (
					<View style={detailsStyles.erroContanier}>
						<Text style={detailsStyles.erroText}>{erro}</Text>
						<TouchableOpacity style={detailsStyles.returnButton}>
							<Text style={detailsStyles.returnButtonText} onPress={getWeatherData}>
								Tenter Novamente
							</Text>
						</TouchableOpacity>
					</View>
				)}
				{!loading && !erro && weatherDatas && <WeatherCrad weather={weatherDatas} />}
			</ScrollView>
		</SafeAreaView>
	);
}
