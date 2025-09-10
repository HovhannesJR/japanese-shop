"use client";

import React from "react";
import { YMaps, Map, Placemark, ZoomControl } from "@pbe/react-yandex-maps";

type StoreYMapProps = {
  lat: number;
  lng: number;
  zoom?: number;
};

const StoreYMap: React.FC<StoreYMapProps> = ({ lat, lng, zoom = 16 }) => {
  const center: [number, number] = [lat, lng];

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <YMaps
        query={{
          apikey: process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY,
          lang: "ru_RU",
        }}
      >
        <Map
          defaultState={{ center, zoom }}
          width="100%"
          height="100%"
          options={{ suppressMapOpenBlock: true }}
        >
          <Placemark
            geometry={center}
            options={{ preset: "islands#redIcon" }}
            properties={{
              hintContent: "Наш магазин",
              balloonContent: "Ереван, ул. …<br/>Часы работы: 10:00–20:00",
            }}
          />
          <ZoomControl options={{ position: { right: 10, top: 10 } }} />
        </Map>
      </YMaps>
    </div>
  );
};

export default StoreYMap;
