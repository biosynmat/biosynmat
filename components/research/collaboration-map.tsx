"use client";

import { useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldData from "world-atlas/countries-110m.json";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";

const locations = [
  {
    name: "United Kingdom",
    shortName: "UK",
    coordinates: [-1.5, 52] as [number, number],
    countryId: "826",
    region: "Europe",
  },
  {
    name: "Germany",
    shortName: "Germany",
    coordinates: [10.5, 51] as [number, number],
    countryId: "276",
    region: "Europe",
  },
  {
    name: "Japan",
    shortName: "Japan",
    coordinates: [138, 37] as [number, number],
    countryId: "392",
    region: "East Asia",
  },
  {
    name: "Thailand",
    shortName: "Thailand",
    coordinates: [101, 15] as [number, number],
    countryId: "764",
    region: "Southeast Asia",
  },
  {
    name: "India",
    shortName: "India",
    coordinates: [78.9, 22] as [number, number],
    countryId: "356",
    region: "South Asia",
  },
  {
    name: "United States of America",
    shortName: "United States",
    coordinates: [-98, 39] as [number, number],
    countryId: "840",
    region: "North America",
  },
] as const;

const cityMarkers = [
  { name: "Delhi", coordinates: [77.209, 28.6139] as [number, number] },
  { name: "Bangalore", coordinates: [77.5946, 12.9716] as [number, number] },
  { name: "Chennai", coordinates: [80.2707, 13.0827] as [number, number] },
  { name: "New York", coordinates: [-74.006, 40.7128] as [number, number] },
  { name: "London", coordinates: [-0.1276, 51.5072] as [number, number] },
  { name: "Berlin", coordinates: [13.405, 52.52] as [number, number] },
  { name: "Tokyo", coordinates: [139.6917, 35.6895] as [number, number] },
  { name: "Bangkok", coordinates: [100.5018, 13.7563] as [number, number] },
] as const;

export const collaborationCountryCount = locations.length;

const topology = worldData as unknown as Topology;
const countries = feature(
  topology,
  topology.objects.countries as GeometryCollection<GeoJsonProperties>,
) as FeatureCollection<Geometry, GeoJsonProperties>;
const projection = geoNaturalEarth1().fitExtent(
  [
    [0, 6],
    [1000, 494],
  ],
  countries,
);
const pathGenerator = geoPath(projection);
const highlightedCountryIds = new Set<string>(
  locations.map((location) => location.countryId),
);

export function CollaborationMap() {
  const [hoveredLocation, setHoveredLocation] = useState<(typeof locations)[number] | null>(null);

  return (
    <section className="overflow-hidden rounded-md bg-void ring-1 ring-white/10">
      <div className="relative overflow-hidden">
        <div className="graticule-dark absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <div className="relative mx-auto aspect-[2/1] w-full px-1 pb-2" aria-label="Interactive world map">
            <svg
              viewBox="0 0 1000 500"
              className="h-full w-full"
              role="img"
              aria-label="World map showing research collaborations in the United Kingdom, Germany, Japan, Thailand, India, and the United States of America, with city markers for Delhi, Bangalore, Chennai, New York, London, Berlin, Tokyo, and Bangkok."
            >
              <g>
                {countries.features.map((country) => {
                  const countryId = String(country.id).padStart(3, "0");
                  const location = locations.find((item) => item.countryId === countryId);
                  const isHighlighted = highlightedCountryIds.has(countryId);
                  const isHovered = hoveredLocation?.countryId === countryId;

                  return (
                    <path
                      key={countryId}
                      d={pathGenerator(country) ?? undefined}
                      fill={isHovered ? "#7cffb2" : isHighlighted ? "rgba(124,255,178,0.22)" : "#14181b"}
                      stroke={isHighlighted ? "#7cffb2" : "#2a3034"}
                      strokeWidth={isHighlighted ? 1.2 : 0.5}
                      className={isHighlighted ? "cursor-pointer transition-colors duration-200 outline-none" : ""}
                      tabIndex={location ? 0 : undefined}
                      aria-label={location ? `Collaboration in ${location.name}` : undefined}
                      onMouseEnter={() => location && setHoveredLocation(location)}
                      onMouseLeave={() => setHoveredLocation(null)}
                      onFocus={() => location && setHoveredLocation(location)}
                      onBlur={() => setHoveredLocation(null)}
                      onKeyDown={(event) => {
                        if (location && (event.key === "Enter" || event.key === " ")) {
                          setHoveredLocation(location);
                        }
                      }}
                    />
                  );
                })}
              </g>

              <g>
                {cityMarkers.map((marker) => {
                  const [x, y] = projection(marker.coordinates) ?? [0, 0];

                  return (
                    <g
                      key={marker.name}
                      aria-label={`City marker for ${marker.name}`}
                      transform={`translate(${x}, ${y})`}
                    >
                      <circle r="3" fill="#ff4f8b" />
                      <circle r="3" fill="none" stroke="#ff4f8b" strokeWidth="1">
                        <animate attributeName="r" from="3" to="16" dur="2.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.9" to="0" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                      <text x="7" y="-6" fill="rgba(236,235,230,0.6)" fontSize="9" fontFamily="var(--font-jetbrains), monospace" letterSpacing="1">
                        {marker.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </g>

              {hoveredLocation &&
                (() => {
                  const [x, y] = projection(hoveredLocation.coordinates) ?? [0, 0];
                  const tooltipWidth = Math.max(92, hoveredLocation.shortName.length * 8 + 24);

                  return (
                    <g pointerEvents="none" transform={`translate(${x}, ${y - 18})`}>
                      <rect
                        x={-tooltipWidth / 2}
                        y="-32"
                        width={tooltipWidth}
                        height="27"
                        rx="3"
                        fill="#ecebe6"
                        stroke="#7cffb2"
                      />
                      <text
                        x="0"
                        y="-14"
                        textAnchor="middle"
                        fill="#050607"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-jetbrains), monospace"
                      >
                        {hoveredLocation.shortName}
                      </text>
                    </g>
                  );
                })()}

            </svg>
          </div>
          <ul className="hud flex flex-wrap gap-2 border-t border-white/10 px-5 py-4 text-white/70 sm:px-8">
            {locations.map((location) => (
              <li
                key={location.countryId}
                onMouseEnter={() => setHoveredLocation(location)}
                onMouseLeave={() => setHoveredLocation(null)}
                className={`rounded-full border px-3 py-1.5 transition ${hoveredLocation?.countryId === location.countryId ? "border-gfp bg-gfp text-void" : "border-white/15"}`}
              >
                {location.name} · {location.region}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
