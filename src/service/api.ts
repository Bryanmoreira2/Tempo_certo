import type { WeatherData, WeatherError } from '@/types/weather.ts';
import axios from 'axios';

export type WeatherResult =
	| { success: true; data: WeatherData }
	| { success: false; error: string };

const API_KEY = process.env.EXPO_PUBLIC_CHAVE_API;
const URL = process.env.EXPO_PUBLIC_BASE_URL_API;

const api = axios.create({
	baseURL: URL,
	params: {
		appid: API_KEY,
		lang: 'pt_br',
		units: 'metric',
	},
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
});

const getErrorMessage = (statusCode: number): string => {
	switch (statusCode) {
		case 400:
			return 'Requisição inválida';
		case 401:
			return 'Chave de API inválida';
		case 404:
			return 'Cidade não encontrada';
		case 429:
			return 'Servidor sobrecarregado. Tente novamente mais tarde';
		case 500:
			return 'Erro interno do servidor Tente novamente mais tarde';
		case 503:
			return 'Serviço Temporariamente indisponível. Tente novamente mais tarde';
		default:
			return 'Erro ao buscar clima, tente novamente mais tarde';
	}
};

export const getCurrentWeather = async (cityName: string): Promise<WeatherResult> => {
	try {
		const trimmedCity = cityName.trim();
		if (!trimmedCity) {
			return {
				success: false,
				error: 'Cidade não informada',
			};
		}

		const response = await api.get<WeatherData>('/weather', {
			params: {
				q: trimmedCity,
			},
		});

		return {
			success: true,
			data: response.data,
		};
	} catch (_err) {
		if (axios.isAxiosError<WeatherError>(_err)) {
			if (_err.response) {
				return {
					success: false,
					error: getErrorMessage(_err.response.status),
				};
			} else if (_err.request) {
				return {
					success: false,
					error: 'Sem conexão com o servidor. Verifique sua conexão com a internet',
				};
			} else {
				return {
					success: false,
					error: 'Erro ao buscar clima. Tente novamente mais tarde',
				};
			}
		}
		return {
			success: false,
			error: 'Erro ao buscar clima',
		};
	}
};
export const getWeatherByCoordinates = async (
	latitude: number,
	longitude: number,
): Promise<WeatherResult> => {
	try {
		const response = await api.get<WeatherData>('/weather', {
			params: {
				lat: latitude,
				lon: longitude,
			},
		});
		return {
			success: true,
			data: response.data,
		};
	} catch (_err) {
		if (axios.isAxiosError<WeatherError>(_err)) {
			if (_err.response) {
				return {
					success: false,
					error: getErrorMessage(_err.response.status),
				};
			} else if (_err.request) {
				return {
					success: false,
					error: 'Sem conexão com o servidor. Verifique sua conexão com a internet',
				};
			}
		}
		return {
			success: false,
			error: 'Erro ao buscar clima',
		};
	}
};

export const getWeatherIcon = (iconCode: string): string => {
	return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};
