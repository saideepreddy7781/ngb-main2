import { Dimensions } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width: deviceWidth, height: deviceHeight} = Dimensions.get('window');

export const hp = percentage => {
    return  (percentage*deviceHeight)/100;
}
export const wp = percentage => {
    return  (percentage*deviceWidth)/100;
}

export async function fetchData(url, cacheExpirationTime = 3600) { // Cache for 1 hour
  const cachedData = await AsyncStorage.getItem(url);

  if (cachedData) {
    const { data, timestamp } = JSON.parse(cachedData);
    const now = Date.now();

    // Check if the cached data is still fresh
    if (now - timestamp < cacheExpirationTime * 1000) {
      return data;
    }
  }

  const response = await fetch(url);
  const data = await response.json();

  AsyncStorage.setItem(url, JSON.stringify({ data, timestamp: Date.now() }));
  return data;
}