"use client";

import React, { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { RESORT_FACTS } from "../../config/facts.config";
import { ArrowUpRightIcon, MapPinIcon } from "./Icons";

export interface MapPoi {
  id: string;
  name: string;
  subtitle: string;
  lng: number;
  lat: number;
  kind: "pousada" | "praia";
}

export const SOLAR_LOCATION_POIS: readonly MapPoi[] = [
  {
    id: "solar-do-forte",
    name: "Solar do Forte",
    subtitle: "Rua dos Cravos, 139 · Acesso Condomínio Samola",
    lng: -45.20776,
    lat: -23.51978,
    kind: "pousada",
  },
  {
    id: "lagoinha",
    name: "Praia da Lagoinha",
    subtitle: "Mar calmo, faixa ampla de areia e águas rasas",
    lng: -45.1993,
    lat: -23.5199,
    kind: "praia",
  },
  {
    id: "sape",
    name: "Praia do Sapê",
    subtitle: "Continuação da Lagoinha, boa para caminhadas e surfe leve",
    lng: -45.2158,
    lat: -23.5277,
    kind: "praia",
  },
  {
    id: "maranduba",
    name: "Praia da Maranduba",
    subtitle: "Estrutura de quiosques, restaurantes e comércio local",
    lng: -45.228,
    lat: -23.5419,
    kind: "praia",
  },
  {
    id: "oeste",
    name: "Praia do Oeste · Trilha das 7 Praias",
    subtitle: "Acesso à trilha costeira preservada no sul de Ubatuba",
    lng: -45.1886,
    lat: -23.5258,
    kind: "praia",
  },
] as const;

interface BrandLocationMapProps {
  compact?: boolean;
  heightClassName?: string;
  showPoiButtons?: boolean;
}

const OPENFREEMAP_STYLE = "https://tiles.openfreemap.org/styles/positron";

function applyBrandPalette(map: import("maplibre-gl").Map) {
  const style = map.getStyle();
  if (!style?.layers) return;

  for (const layer of style.layers) {
    const id = layer.id.toLowerCase();
    try {
      if (layer.type === "background") {
        map.setPaintProperty(layer.id, "background-color", "#F4ECE0");
      } else if (layer.type === "fill") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "fill-color", "#A9D3CE");
        } else if (
          id.includes("park") ||
          id.includes("wood") ||
          id.includes("forest") ||
          id.includes("grass") ||
          id.includes("green") ||
          id.includes("landcover")
        ) {
          map.setPaintProperty(layer.id, "fill-color", "#D5E2D4");
        } else if (id.includes("sand") || id.includes("beach")) {
          map.setPaintProperty(layer.id, "fill-color", "#EADFC8");
        } else if (id.includes("building")) {
          map.setPaintProperty(layer.id, "fill-color", "#E3D6C1");
        }
      } else if (layer.type === "line") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "line-color", "#5FAAA6");
        } else if (id.includes("motorway") || id.includes("trunk") || id.includes("primary")) {
          map.setPaintProperty(layer.id, "line-color", "#D4902A");
        } else if (id.includes("road") || id.includes("street") || id.includes("secondary")) {
          map.setPaintProperty(layer.id, "line-color", "#FFFDF9");
        }
      } else if (layer.type === "symbol") {
        if (id.includes("water")) {
          map.setPaintProperty(layer.id, "text-color", "#183F3E");
        } else if (id.includes("place") || id.includes("label") || id.includes("road")) {
          map.setPaintProperty(layer.id, "text-color", "#183F3E");
          map.setPaintProperty(layer.id, "text-halo-color", "#F7F1E5");
        }
      }
    } catch {
      // Ignora propriedades não suportadas por camadas específicas do estilo vetorial
    }
  }
}

export function BrandLocationMap({
  compact = false,
  heightClassName,
  showPoiButtons = false,
}: BrandLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("maplibre-gl").Map | null>(null);
  const [activePoiId, setActivePoiId] = useState<string>("solar-do-forte");
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const pois = compact ? SOLAR_LOCATION_POIS.slice(0, 3) : SOLAR_LOCATION_POIS;
    let cancelled = false;
    let mapInstance: import("maplibre-gl").Map | null = null;
    const markers: import("maplibre-gl").Marker[] = [];

    const init = async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

        if (cancelled || !containerRef.current) return;

        mapInstance = new maplibregl.Map({
          container: containerRef.current,
          style: OPENFREEMAP_STYLE,
          center: compact ? [-45.2042, -23.5205] : [-45.2078, -23.5245],
          zoom: compact ? 13.4 : 12.6,
          attributionControl: false,
          scrollZoom: false,
          dragRotate: false,
          pitchWithRotate: false,
        });

        mapRef.current = mapInstance;

        mapInstance.addControl(
          new maplibregl.NavigationControl({ showCompass: false }),
          "top-right"
        );
        mapInstance.addControl(
          new maplibregl.AttributionControl({ compact: true }),
          "bottom-right"
        );

        mapInstance.on("style.load", () => {
          if (!mapInstance || cancelled) return;
          applyBrandPalette(mapInstance);
          setMapReady(true);
        });

        mapInstance.on("error", () => {
          // Mantém o mapa utilizável mesmo se um tile secundário demorar
        });

        pois.forEach((poi) => {
          if (!mapInstance) return;

          const el = document.createElement("button");
          el.type = "button";
          el.setAttribute("aria-label", `${poi.name} — ${poi.subtitle}`);
          el.className = "solar-map-marker-btn";

          if (poi.kind === "pousada") {
            el.style.zIndex = "20";
            el.innerHTML = `
              <span style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:9999px;background:#183F3E;color:#F7F1E5;font-size:12px;font-weight:600;letter-spacing:-0.01em;border:2px solid #D4902A;box-shadow:0 8px 20px rgba(24,63,62,0.34);white-space:nowrap;cursor:pointer;">
                <span style="width:8px;height:8px;border-radius:9999px;background:#ED9A12;display:inline-block;"></span>
                ${poi.name}
              </span>
            `;
          } else {
            el.style.zIndex = "10";
            el.innerHTML = `
              <span style="display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:9999px;background:#F7F1E5;color:#183F3E;font-size:11px;font-weight:600;border:1.5px solid #5FAAA6;box-shadow:0 4px 12px rgba(24,63,62,0.18);white-space:nowrap;cursor:pointer;">
                <span style="width:6px;height:6px;border-radius:9999px;background:#5FAAA6;display:inline-block;"></span>
                ${poi.name}
              </span>
            `;
          }

          const popup = new maplibregl.Popup({
            offset: 18,
            closeButton: false,
            maxWidth: "240px",
          }).setHTML(
            `<div style="font-family:var(--font-inter),sans-serif;padding:2px 4px;color:#183F3E;">
              <strong style="display:block;font-size:13px;font-weight:600;">${poi.name}</strong>
              <span style="display:block;margin-top:2px;font-size:12px;color:#475450;line-height:1.35;">${poi.subtitle}</span>
            </div>`
          );

          el.addEventListener("click", () => {
            setActivePoiId(poi.id);
          });

          const anchor =
            poi.id === "solar-do-forte"
              ? "bottom-right"
              : poi.id === "lagoinha"
              ? "top-left"
              : "bottom";

          const marker = new maplibregl.Marker({ element: el, anchor })
            .setLngLat([poi.lng, poi.lat])
            .setPopup(popup)
            .addTo(mapInstance);

          markers.push(marker);
        });
      } catch {
        if (!cancelled) setMapError(true);
      }
    };

    void init();

    return () => {
      cancelled = true;
      markers.forEach((m) => m.remove());
      if (mapInstance) {
        mapInstance.remove();
      }
      mapRef.current = null;
    };
  }, [compact]);

  const handleFocusPoi = (poi: MapPoi) => {
    setActivePoiId(poi.id);
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({
      center: [poi.lng, poi.lat],
      zoom: poi.kind === "pousada" ? 14.5 : 13.8,
      duration: 900,
      essential: true,
    });
  };

  return (
    <div className="flex h-full w-full flex-col">
      {showPoiButtons && (
        <div
          className="mb-3 flex flex-wrap gap-2"
          role="group"
          aria-label="Pontos de interesse no mapa"
        >
          {SOLAR_LOCATION_POIS.map((poi) => {
            const active = activePoiId === poi.id;
            return (
              <button
                key={poi.id}
                type="button"
                onClick={() => handleFocusPoi(poi)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[var(--bg-dark)] text-[var(--text-inverse)]"
                    : "border border-[var(--border-light)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    poi.kind === "pousada" ? "bg-[var(--ambar-solar)]" : "bg-[var(--verde-mar)]"
                  }`}
                />
                <span>{poi.name}</span>
              </button>
            );
          })}
        </div>
      )}

      <div
        className={`relative w-full flex-1 overflow-hidden rounded-[20px] border border-[var(--border-light)] bg-[#F4ECE0] ${
          heightClassName || (compact ? "min-h-[280px] sm:min-h-[320px]" : "min-h-[420px] lg:min-h-[480px]")
        }`}
      >
        {!mapError ? (
          <>
            <div
              ref={containerRef}
              className="h-full w-full min-h-[inherit]"
              aria-label="Mapa interativo da localização do Solar do Forte na Praia da Lagoinha, Ubatuba"
            />
            {!mapReady && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#F4ECE0]/90 text-sm font-medium text-[var(--verde-mar-profundo)]">
                Carregando mapa da Praia da Lagoinha...
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-6 text-center text-[var(--text-primary)]">
            <MapPinIcon size={28} className="text-[var(--accent)]" />
            <p className="max-w-xs text-sm text-[var(--text-secondary)]">
              {RESORT_FACTS.enderecoCompleto}
            </p>
            <a
              href={RESORT_FACTS.redesSociais.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--bg-dark)] px-5 py-2.5 text-sm font-medium text-[var(--text-inverse)]"
            >
              <span>Abrir no Google Maps</span>
              <ArrowUpRightIcon size={16} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
