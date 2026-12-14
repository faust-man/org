import React from 'react';
import { MapContainer, AttributionControl, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Photo } from './Content';

export default function MapPage({ stops }) {
  return <main className="page map-page">
    <div className="page-heading"><p className="eyebrow">Путеводитель по Верхневолжью</p><h1>Карта мест</h1><p>Выберите точку, чтобы узнать о месте и увидеть фотографию.</p></div>
    <MapContainer center={[57.35, 34.6]} zoom={7} scrollWheelZoom attributionControl={false} className="map" aria-label="Карта достопримечательностей Тверской области">
      <AttributionControl prefix='<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">Leaflet</a>' />
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {stops.map(stop => <CircleMarker key={stop.id} center={stop.coordinates} radius={8} pathOptions={{ color: '#fff', weight: 2, fillColor: '#bd633e', fillOpacity: 1 }}>
        <Popup><div className="map-popup"><h2>{stop.name}</h2><Photo photo={stop.photo} /><p>{stop.summary}</p></div></Popup>
      </CircleMarker>)}
    </MapContainer>
    <p className="map-note">Для загрузки подложки карты необходимо подключение к интернету.</p>
  </main>;
}
