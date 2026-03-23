import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import * as BackgroundFetch from 'expo-background-fetch';
import { supabase } from '../lib/supabase';

const LOCATION_TASK_NAME = 'background-location-task';

// 1. Define the background task
TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }: any) => {
  if (error) {
    console.error('Background location task error:', error);
    return;
  }
  if (data) {
    const { locations } = data;
    const location = locations[0];
    if (location) {
      console.log('Background location received:', location.coords);
      
      // Persist to Supabase
      const { error: dbError } = await supabase.from('location_logs').insert({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        recorded_at: new Date(location.timestamp).toISOString(),
      });

      if (dbError) console.error('Error saving location log:', dbError);
    }
  }
});

// 2. Register the task
export const registerLocationTask = async () => {
  const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
  if (foregroundStatus !== 'granted') {
    console.error('Foreground location permission not granted');
    return;
  }

  const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
  if (backgroundStatus !== 'granted') {
    console.error('Background location permission not granted');
    return;
  }

  await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
    accuracy: Location.Accuracy.Balanced,
    timeInterval: 15 * 60 * 1000, // 15 minutes default
    distanceInterval: 0,
    foregroundService: {
      notificationTitle: 'Safety Monitoring Active',
      notificationBody: 'Your location is being monitored for safety.',
    },
  });
};

export const unregisterLocationTask = async () => {
  await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
};
