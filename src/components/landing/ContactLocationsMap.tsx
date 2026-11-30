import { useEffect, useRef } from "react";
import * as L from "leaflet";
import "leaflet/dist/leaflet.css";

export type ContactOfficeLocation = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
};

interface ContactLocationsMapProps {
  offices: ContactOfficeLocation[];
}

export function ContactLocationsMap({ offices }: ContactLocationsMapProps) {
  const mapElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = mapElementRef.current;
    if (!element) return;

    const map = L.map(element, {
      attributionControl: false,
      scrollWheelZoom: false,
      zoomControl: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>',
    }).addTo(map);

    const markers = offices.map((office, index) => {
      const marker = L.marker([office.latitude, office.longitude], {
        alt: office.name,
        icon: L.divIcon({
          className: `urni-office-marker urni-office-marker--${index + 1}`,
          html: `<span class="urni-office-pin"><span>${String(index + 1).padStart(2, "0")}</span></span>`,
          iconAnchor: [23, 23],
          iconSize: [46, 46],
        }),
        title: office.name,
      }).addTo(map);

      const popup = document.createElement("div");
      const heading = document.createElement("strong");
      heading.textContent = office.name;
      const address = document.createElement("p");
      address.textContent = office.address;
      popup.append(heading, address);
      marker.bindPopup(popup);

      return marker;
    });

    L.control.attribution({ position: "topright", prefix: false }).addTo(map);
    map.fitBounds(L.featureGroup(markers).getBounds(), {
      maxZoom: 12,
      padding: [72, 72],
    });

    return () => {
      map.remove();
    };
  }, [offices]);

  return (
    <div
      ref={mapElementRef}
      aria-label="Interactive map of URNI office locations in Abuja"
      className="contact-locations-map contact-map-enter absolute inset-0 z-0"
      role="region"
    />
  );
}
