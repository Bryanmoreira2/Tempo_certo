import { getWeatherIcon } from '@/service/api';
import { weatherCardStyles } from '@/styles/weathercard.styles';
import type { WeatherData } from '@/types/weather.ts';
import { useEffect } from 'react';
import { Image, Text, View } from 'react-native';

interface WeatherCradProps {
	weather: WeatherData;
}

export default function WeatherCrad({ weather }: WeatherCradProps) {
	useEffect(() => {
		console.log(getWeatherIcon(weather.weather[0].icon));
	}, [weather.weather[0].icon]);

	return (
		<View style={weatherCardStyles.card}>
			<Text style={weatherCardStyles.cityName}>{weather.name}</Text>
			{weather.weather[0] && (
				<Image
					source={{ uri: getWeatherIcon(weather.weather[0].icon) }}
					style={weatherCardStyles.weatherIcon}
				/>
			)}
			<Text style={weatherCardStyles.temperature}>{Math.round(weather.main.temp)}°C</Text>
			{weather.weather[0] && (
				<Text style={weatherCardStyles.description}>
					{weather.weather[0].description}
				</Text>
			)}
			<View style={weatherCardStyles.detailsContainer}>
				<View style={weatherCardStyles.detailItem}>
					<Text style={weatherCardStyles.detailLabel}>Sensação Térmica:</Text>
					<Text style={weatherCardStyles.detailValue}>
						{' '}
						{Math.round(weather.main.feels_like)}°C
					</Text>
				</View>
				<View style={weatherCardStyles.detailItem}>
					<Text style={weatherCardStyles.detailLabel}>Umidade:</Text>
					<Text style={weatherCardStyles.detailValue}> {weather.main.humidity}%</Text>
				</View>
				<View style={weatherCardStyles.detailItem}>
					<Text style={weatherCardStyles.detailLabel}>Vento:</Text>
					<Text style={weatherCardStyles.detailValue}> {weather.wind.speed}</Text>
				</View>
			</View>
		</View>
	);
}
