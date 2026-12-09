import React from 'react';
import { NavLink, Link, Routes, Route } from 'react-router-dom';
import MapPage from './components/MapPage';
import { Photo, PhotoCredit, Sources, photoUrl } from './components/Content';
import { routes } from './data/routes';
import { tverStops } from './data/tver';
import { torzhokZavidovoStops } from './data/torzhok-zavidovo';
import { seligerStops } from './data/seliger';
import { hotelGroups, hotelPricingNote } from './data/hotels';

const stops = [...tverStops, ...torzhokZavidovoStops, ...seligerStops];
const byId = Object.fromEntries(stops.map(stop => [stop.id, stop]));

function Home() {
  const heroPhoto = byId['seliger-lake']?.photo;
  const heroPhotoUrl = photoUrl(heroPhoto);
  return <main>
    <section className="hero" style={heroPhotoUrl ? { backgroundImage: `linear-gradient(90deg, rgba(20,40,33,.88), rgba(20,40,33,.25)), url("${heroPhotoUrl}")` } : undefined}><div className="hero-inner"><p className="eyebrow">Путеводитель по Верхневолжью</p><h1>Там, где<br />начинается Волга</h1><p>Города с долгой историей, озёра и дороги Тверской области — в трёх путешествиях по региону.</p><Link className="button light" to="/routes">Выбрать маршрут <span>↗</span></Link></div><div className="hero-credit"><PhotoCredit photo={heroPhoto} /></div></section>
    <section className="intro-section"><div><p className="eyebrow">О регионе</p><h2>От городских улиц<br />до большой воды</h2></div><div className="intro-copy"><p>Тверская область лежит между Москвой и Санкт-Петербургом. Здесь, на Валдайской возвышенности, берёт начало Волга, а озеро Селигер объединяет плёсы и острова.</p><p>В Твери прогулка вдоль реки соседствует с историей Путевого дворца. В Торжке сохраняют традиции золотного шитья; дальше на север дорога ведёт к Осташкову и озёрным берегам.</p><p className="sources">Подробнее: <a href="https://nationalatlas.ru/tom4/306-307.html" target="_blank" rel="noreferrer">Национальный атлас России: Селигер и исток Волги</a> · <a href="https://www.culture.ru/institutes/14532/tverskoi-imperatorskii-putevoi-dvorec" target="_blank" rel="noreferrer">Культура.РФ: Путевой дворец</a> · <a href="https://clgz.ru/node/18448" target="_blank" rel="noreferrer">Центрально-Лесной заповедник</a></p><Link className="text-link" to="/map">Открыть карту →</Link></div></section>
    <section className="home-routes"><div className="section-title"><div><p className="eyebrow">Идеи для поездки</p><h2>Три взгляда на край</h2></div><Link className="text-link" to="/routes">Все маршруты →</Link></div><div className="route-teasers">{routes.map((route, i) => <Link to={`/routes#${route.id}`} key={route.id}><span>0{i + 1}</span><h3>{route.title}</h3><p>{route.stops.length} остановок</p><b>↗</b></Link>)}</div></section>
  </main>;
}

function Hotels() {
  return <section className="hotels"><div className="section-title"><div><p className="eyebrow">Планирование поездки</p><h2>Где остановиться</h2></div></div><p>{hotelPricingNote}</p><div className="hotel-grid">{hotelGroups.map(group => <div className="hotel-group" key={group.locality}><h3>{group.locality}</h3>{group.hotels.map(hotel => <article key={hotel.name}><h4>{hotel.name}</h4><p>{hotel.address}</p><p>{hotel.price}</p><Sources sources={hotel.sources} /></article>)}</div>)}</div></section>;
}

function RoutesPage() {
  return <main className="page routes-page"><header className="page-heading"><p className="eyebrow">Путеводитель по Верхневолжью</p><h1>Маршруты</h1><p>Три истории о местах, которые стоит увидеть не спеша. Уточняйте расписания, условия посещения и работу объектов перед поездкой.</p></header>
    <nav className="route-index" aria-label="Выбор маршрута">{routes.map((route, i) => <Link key={route.id} to={`#${route.id}`}><span>0{i + 1}</span>{route.title} <b>↓</b></Link>)}</nav>
    {routes.map((route, i) => <section className="itinerary" id={route.id} key={route.id}><header className="itinerary-heading"><p className="eyebrow">Маршрут 0{i + 1} · {route.stops.length} остановок</p><h2>{route.title}</h2><p>{route.intro}</p>{route.source && <p>Об экскурсии: <a href={route.source.url} target="_blank" rel="noreferrer">{route.source.title}</a></p>}</header><div className="stops">{route.stops.map(([id, transition], index) => {
      const stop = byId[id];
      return <article className="stop" key={id}><div className="stop-number">{String(index + 1).padStart(2, '0')}</div><div className="stop-body"><p className="locality">{stop.locality}</p><h3>{stop.name}</h3><p className="transition"><strong>{index === 0 ? 'Начало маршрута.' : 'Как продолжить путь.'}</strong> {transition}</p><div className="stop-content"><Photo photo={stop.photo} /><div><p>{stop.description}</p><p><strong>Как добраться:</strong> {stop.directions}</p><Sources sources={stop.sources} /></div></div></div></article>;
    })}</div></section>)}
    <Hotels />
  </main>;
}

export default function App() {
  return <><header className="site-header"><Link className="brand" to="/" aria-label="Верхневолжье — на главную"><span className="brand-mark">В</span><span>Верхневолжье<small>Путеводитель</small></span></Link><nav aria-label="Главная навигация"><NavLink end to="/">Главная</NavLink><NavLink to="/map">Карта</NavLink><NavLink to="/routes">Маршруты</NavLink></nav></header><Routes><Route path="/" element={<Home />} /><Route path="/map" element={<MapPage stops={stops} />} /><Route path="/routes" element={<RoutesPage />} /><Route path="*" element={<main className="page"><h1>Страница не найдена</h1><Link to="/">На главную</Link></main>} /></Routes><footer><div className="footer-brand">Верхневолжье</div><p>Путеводитель для неспешных путешествий</p><Link to="/routes">К маршрутам ↗</Link></footer></>;
}
