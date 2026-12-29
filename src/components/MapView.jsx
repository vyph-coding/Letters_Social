import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

const HCM = [106.7009, 10.7769]; // [longitude, latitude]

async function reverseGeocodeArea(lng, lat, token) {
  try {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?types=locality,district,place,region&language=vi&access_token=${token}`;
    const res = await fetch(url);
    if (!res.ok) return "";
    const data = await res.json();
    const features = data.features || [];

    const locality = features.find((f) => f.place_type?.includes("locality"));
    const district = features.find((f) => f.place_type?.includes("district"));
    const place = features.find((f) => f.place_type?.includes("place"));
    const region = features.find((f) => f.place_type?.includes("region"));

    const parts = [];
    const sub = district?.text || locality?.text;
    const main = place?.text || region?.text;

    if (sub) parts.push(sub);
    if (main && main !== sub) parts.push(main);

    return parts.join(", ") || features[0]?.text || "";
  } catch {
    return "";
  }
}

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const rawToken = import.meta.env.VITE_MAPBOX_TOKEN;
  const token =
    rawToken && rawToken !== "pk.DAN_TOKEN_PUBLIC_CUA_BAN" ? rawToken : "";

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return;

    let cancelled = false;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: HCM,
      zoom: 11,
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl());

    const marker = new mapboxgl.Marker({ color: "#e63946" })
      .setLngLat(HCM)
      .addTo(map);
    markerRef.current = marker;

    async function emitLocation(lng, lat) {
      callbackRef.current?.({ lng, lat, label: "Đang tìm tên khu vực..." });
      const label = await reverseGeocodeArea(lng, lat, token);
      if (!cancelled) {
        callbackRef.current?.({ lng, lat, label });
      }
    }

    // Bài 4: Tìm kiếm địa điểm trên bản đồ (đặt sau khi tạo marker)
    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      placeholder: "Tìm địa điểm...",
      language: "vi",
      proximity: { longitude: HCM[0], latitude: HCM[1] },
    });
    map.addControl(geocoder, "top-left");
    geocoder.on("result", (event) => {
      const [lng, lat] = event.result.center;
      marker.setLngLat([lng, lat]);
      emitLocation(lng, lat);
    });

    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      emitLocation(lng, lat);
    }
    map.on("click", selectPoint);

    return () => {
      cancelled = true;
      map.off("click", selectPoint);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]);

  if (!token) {
    return (
      <p className="api-error-banner" role="alert">
        Chưa cấu hình VITE_MAPBOX_TOKEN. Hãy dán public token Mapbox vào file{" "}
        <code>.env.local</code> rồi khởi động lại <code>npm run dev</code>.
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default MapView;
