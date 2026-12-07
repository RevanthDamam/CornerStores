import { useState, useEffect, useCallback } from "react";
import { DEFAULT_CENTER } from "@/data/catalog";

interface GeolocationState {
  position: [number, number];
  loading: boolean;
  error: string | null;
  permissionDenied: boolean;
  refresh: () => void;
}

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<Omit<GeolocationState, "refresh">>({
    position: DEFAULT_CENTER,
    loading: true,
    error: null,
    permissionDenied: false,
  });

  const refresh = useCallback(() => {
    if (!navigator.geolocation) {
      setState(s => ({ ...s, loading: false, error: "Geolocation not supported" }));
      return;
    }

    setState(s => ({ ...s, loading: true, error: null }));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          position: [pos.coords.latitude, pos.coords.longitude],
          loading: false,
          error: null,
          permissionDenied: false,
        });
      },
      (err) => {
        setState(s => ({
          ...s,
          loading: false,
          error: err.message,
          permissionDenied: err.code === err.PERMISSION_DENIED,
        }));
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { ...state, refresh };
}
