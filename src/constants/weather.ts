import sunnyIcon from '../assets/icons/sunny.jpeg';
import rainyIcon from '../assets/icons/rainy.jpeg';
import cloudyIcon from '../assets/icons/cloudy.jpeg';
import type { WeatherIconName } from '../utils/getWeatherIcon';

export const weatherIcons: Record<WeatherIconName, string> = {
  sunny: sunnyIcon,
  rainy: rainyIcon,
  cloudy: cloudyIcon,
};
