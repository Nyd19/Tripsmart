import React, { useState } from 'react';
import { Platform, Text, View } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { CONFIG } from './config';

// Phase 2 map check. Uses the default provider. On an iPhone this should be Apple Maps.
export default function MapCheck({ onReady }: { onReady?: () => void }) {
  const [ready, setReady] = useState(false);
  return (
    <View>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={{ height: 240, borderRadius: 8 }}
        initialRegion={{ latitude: 38.7223, longitude: -9.1393, latitudeDelta: 0.08, longitudeDelta: 0.08 }}
        onMapReady={() => {
          setReady(true);
          onReady?.();
        }}
      >
        <Marker coordinate={{ latitude: 38.6916, longitude: -9.2160 }} title="Belem Tower" description="Sample attraction" />
      </MapView>
      <Text style={{ fontSize: 12, color: '#52606d', marginTop: 4 }}>
        {CONFIG.CREDIT_OSM} (attraction data) · Platform {Platform.OS} · map ready: {String(ready)}
      </Text>
    </View>
  );
}
