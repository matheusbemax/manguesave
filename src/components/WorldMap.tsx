import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in Leaflet with custom SVG icon
const DefaultIcon = L.divIcon({
  html: `<svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
    <path fill="#1475fcff" stroke="#fff" stroke-width="2" d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0zm0 18c-3 0-5.5-2.5-5.5-5.5S9.5 7 12.5 7s5.5 2.5 5.5 5.5S15.5 18 12.5 18z"/>
  </svg>`,
  className: "custom-div-icon",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface CountryInfo {
  name: string;
  coordinates: string;
  area: string;
  capital?: string;
  population?: string;
}

interface GameAction {
  text: string;
  isCorrect: boolean;
  outcome: string;
}

interface EnvironmentalProblem {
  title: string;
  description: string;
  actions: GameAction[];
}

const environmentalProblems: EnvironmentalProblem[] = [
  {
    title: "Severe Drought Crisis",
    description:
      "This region is facing an unprecedented drought. Crops are failing, water sources are depleting, and farmers are losing their livelihoods. The local ecosystem is at risk of collapse.",
    actions: [
      {
        text: "Implement advanced irrigation systems and drought-resistant crops",
        isCorrect: true,
        outcome:
          "✅ SUCCESS! Your sustainable approach saved the region! Water conservation and resilient agriculture restored the ecosystem and secured food production for generations.",
      },
      {
        text: "Increase water extraction from underground sources",
        isCorrect: false,
        outcome:
          "❌ DISASTER! Over-extraction depleted the aquifers permanently. The region became uninhabitable and agricultural production ceased forever.",
      },
      {
        text: "Use chemical cloud seeding to force rain",
        isCorrect: false,
        outcome:
          "❌ ECOLOGICAL COLLAPSE! The chemicals poisoned the atmosphere and disrupted weather patterns globally, causing environmental chaos worldwide.",
      },
    ],
  },
  {
    title: "Soil Degradation Emergency",
    description:
      "Years of intensive farming have left the soil depleted and eroded. The land can no longer sustain crops, threatening food security for millions of people.",
    actions: [
      {
        text: "Introduce regenerative farming and cover crops",
        isCorrect: true,
        outcome:
          "✅ VICTORY! Your regenerative approach restored soil health! The land became more fertile than ever, supporting both agriculture and biodiversity.",
      },
      {
        text: "Apply massive amounts of chemical fertilizers",
        isCorrect: false,
        outcome:
          "❌ TOXIC WASTELAND! The chemicals contaminated groundwater and created dead zones. The area became uninhabitable for decades.",
      },
      {
        text: "Clear more forests for new farmland",
        isCorrect: false,
        outcome:
          "❌ CLIMATE DISASTER! Deforestation accelerated global warming and destroyed crucial carbon sinks, pushing the planet past the climate tipping point.",
      },
    ],
  },
  {
    title: "Invasive Species Outbreak",
    description:
      "Foreign pests have invaded local crops, destroying harvests and threatening native species. The agricultural ecosystem is under siege and biodiversity is collapsing.",
    actions: [
      {
        text: "Introduce natural predators and biocontrol methods",
        isCorrect: true,
        outcome:
          "✅ ECOSYSTEM SAVED! Your biological approach restored natural balance! Native species recovered and sustainable pest control was established.",
      },
      {
        text: "Spray powerful pesticides across the entire region",
        isCorrect: false,
        outcome:
          "❌ BIODIVERSITY COLLAPSE! The pesticides killed beneficial insects and pollinators. Food production crashed and the ecosystem died.",
      },
      {
        text: "Burn all infected crops and surrounding areas",
        isCorrect: false,
        outcome:
          "❌ ENVIRONMENTAL CATASTROPHE! The fires spread uncontrollably, destroying vast ecosystems and releasing massive amounts of CO2 into the atmosphere.",
      },
    ],
  },
  {
    title: "Water Pollution Crisis",
    description:
      "Industrial runoff has contaminated local water sources. Crops are dying from toxic water, and the entire food chain is at risk of contamination.",
    actions: [
      {
        text: "Install water treatment systems and create buffer zones",
        isCorrect: true,
        outcome:
          "✅ WATER RESTORED! Your filtration systems cleaned the water and protected agriculture! The ecosystem recovered and became healthier than before.",
      },
      {
        text: "Dilute the pollution by increasing water flow",
        isCorrect: false,
        outcome:
          "❌ WIDESPREAD CONTAMINATION! The toxins spread to neighboring regions, poisoning multiple water systems and creating a continental crisis.",
      },
      {
        text: "Relocate all agriculture to uncontaminated areas",
        isCorrect: false,
        outcome:
          "❌ MASS DISPLACEMENT! Relocating agriculture destroyed natural habitats and displaced communities, causing social and environmental chaos.",
      },
    ],
  },
  {
    title: "Climate Change Impact",
    description:
      "Rising temperatures and erratic weather patterns are devastating local agriculture. Traditional farming methods are failing as the climate becomes increasingly unpredictable.",
    actions: [
      {
        text: "Develop climate-resilient crops and sustainable practices",
        isCorrect: true,
        outcome:
          "✅ CLIMATE ADAPTATION SUCCESS! Your innovative approach created a model for sustainable agriculture that other regions copied worldwide!",
      },
      {
        text: "Use air conditioning to cool large agricultural areas",
        isCorrect: false,
        outcome:
          "❌ ENERGY CRISIS! The massive energy consumption increased carbon emissions dramatically, accelerating climate change globally.",
      },
      {
        text: "Move all agriculture to controlled indoor facilities",
        isCorrect: false,
        outcome:
          "❌ RESOURCE DEPLETION! The energy and material costs were unsustainable, bankrupting the region and creating massive waste.",
      },
    ],
  },
];

const WorldMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryInfo | null>(
    null
  );
  const [showModal, setShowModal] = useState(false);
  const [currentProblem, setCurrentProblem] =
    useState<EnvironmentalProblem | null>(null);
  const [gamePhase, setGamePhase] = useState<"problem" | "result" | "info">(
    "info"
  );
  const [actionResult, setActionResult] = useState<string>("");
  const [score, setScore] = useState(0);

  const handleActionChoice = (action: GameAction) => {
    setActionResult(action.outcome);
    setGamePhase("result");

    if (action.isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setGamePhase("info");
    setCurrentProblem(null);
    setActionResult("");
  };

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      // Create map instance
      const map = L.map(mapRef.current, {
        center: [20, 0], // Center on equator
        zoom: 2,
        minZoom: 2,
        maxZoom: 18,
        worldCopyJump: true, // Enable seamless world wrapping
      });

      // Add OpenStreetMap tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
        tileSize: 256,
      }).addTo(map);

      // Add countries layer with hover effect using a simple approach
      const addCountriesLayer = async () => {
        try {
          // Use Natural Earth data for world countries (reliable source)
          const response = await fetch(
            "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson"
          );
          const countriesData = await response.json();

          // Create country layer with hover effects
          L.geoJSON(countriesData, {
            style: {
              fillColor: "transparent",
              weight: 1,
              opacity: 0.1,
              color: "#ccc",
              fillOpacity: 0,
            },
            onEachFeature: (feature, layer) => {
              const geoLayer = layer as L.GeoJSON;

              // Add hover effects
              geoLayer.on({
                mouseover: () => {
                  geoLayer.setStyle({
                    weight: 3,
                    color: "#ff0000",
                    fillOpacity: 0.4,
                    fillColor: "#ff0000",
                  });
                },
                mouseout: () => {
                  geoLayer.setStyle({
                    fillColor: "transparent",
                    weight: 1,
                    opacity: 0.1,
                    color: "#ccc",
                    fillOpacity: 0,
                  });
                },
                click: (e) => {
                  const countryName =
                    feature.properties?.NAME ||
                    feature.properties?.name ||
                    "Unknown Country";
                  const bounds = geoLayer.getBounds();
                  const center = bounds.getCenter();

                  // Calcular área aproximada (muito simplificado)
                  const area = feature.properties?.AREA || "Not available";
                  const population =
                    feature.properties?.POP_EST || "Not available";
                  const capital =
                    feature.properties?.CAPITAL || "Not available";

                  const countryInfo: CountryInfo = {
                    name: countryName,
                    coordinates: `${center.lat.toFixed(
                      4
                    )}, ${center.lng.toFixed(4)}`,
                    area:
                      typeof area === "number"
                        ? `${area.toLocaleString()} km²`
                        : area,
                    capital: capital,
                    population:
                      typeof population === "number"
                        ? population.toLocaleString()
                        : population,
                  };

                  // Selecionar um problema ambiental aleatório
                  const randomProblem =
                    environmentalProblems[
                      Math.floor(Math.random() * environmentalProblems.length)
                    ];

                  setSelectedCountry(countryInfo);
                  setCurrentProblem(randomProblem);
                  setGamePhase("problem");
                  setShowModal(true);

                  // Prevenir que o clique no mapa seja executado
                  L.DomEvent.stopPropagation(e);
                },
              });

              // Add tooltip with country name
              const countryName =
                feature.properties?.NAME || feature.properties?.name || "País";
              geoLayer.bindTooltip(countryName, {
                permanent: false,
                direction: "center",
                className: "country-tooltip",
              });
            },
          }).addTo(map);
        } catch (error) {
          console.log("Erro ao carregar países:", error);
          addSimpleHoverEffect();
        }
      };

      // Simple hover effect as fallback - adiciona CSS que funciona
      const addSimpleHoverEffect = () => {
        const style = document.createElement("style");
        style.textContent = `
          .leaflet-container {
            cursor: crosshair !important;
          }
          
          .leaflet-tile-container img:hover {
            filter: hue-rotate(0deg) saturate(150%) contrast(120%) !important;
            border: 3px solid #ff0000 !important;
            box-shadow: 0 0 20px rgba(255, 0, 0, 0.6) !important;
          }
          
          .country-tooltip {
            background: rgba(0, 0, 0, 0.9) !important;
            border: 2px solid #ff0000 !important;
            border-radius: 6px !important;
            color: white !important;
            font-weight: bold !important;
            padding: 8px 12px !important;
            font-size: 14px !important;
          }
        `;
        document.head.appendChild(style);

        // Adicionar efeito visual no hover do mapa
        let hoverTimeout: number;

        map.on("mousemove", () => {
          // Limpar timeout anterior
          clearTimeout(hoverTimeout);

          // Adicionar classe de hover ao container do mapa
          if (mapRef.current) {
            mapRef.current.style.filter = "hue-rotate(10deg) saturate(120%)";
          }

          // Remover efeito após um delay
          hoverTimeout = window.setTimeout(() => {
            if (mapRef.current) {
              mapRef.current.style.filter = "";
            }
          }, 200);
        });

        console.log("Hover fallback ativado - movimente o mouse sobre o mapa");
      };

      // Try to load countries
      addCountriesLayer();

      // Add some example markers for major cities
      const cities = [
        { name: "São Paulo", lat: -23.5505, lng: -46.6333 },
        { name: "New York", lat: 40.7128, lng: -74.006 },
        { name: "London", lat: 51.5074, lng: -0.1278 },
        { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
        { name: "Sydney", lat: -33.8688, lng: 151.2093 },
        { name: "Cairo", lat: 30.0444, lng: 31.2357 },
        { name: "Mumbai", lat: 19.076, lng: 72.8777 },
      ];

      cities.forEach((city) => {
        L.marker([city.lat, city.lng])
          .addTo(map)
          .bindPopup(
            `<b>${city.name}</b><br/>Lat: ${city.lat}<br/>Lng: ${city.lng}`
          );
      });

      // Add click event to show coordinates
      map.on("click", (e) => {
        L.popup()
          .setLatLng(e.latlng)
          .setContent(
            `Coordenadas:<br/>Lat: ${e.latlng.lat.toFixed(
              4
            )}<br/>Lng: ${e.latlng.lng.toFixed(4)}`
          )
          .openOn(map);
      });

      mapInstanceRef.current = map;
    }

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      {/* Game Instructions Header */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          right: "20px",
          background: "rgba(26, 26, 26, 0.95)",
          color: "white",
          padding: "16px 24px",
          borderRadius: "12px",
          zIndex: 1000,
          border: "2px solid #ff4444",
          textAlign: "center",
        }}
      >
        <h3 style={{ margin: "0 0 8px 0", color: "#ff4444", fontSize: "20px" }}>
          🌱 MANGUE.SAVE - Agricultural Crisis Simulator
        </h3>
        <p style={{ margin: 0, fontSize: "14px", color: "#ccc" }}>
          Click on any country to face environmental challenges. Make the right
          decisions to save the world! | Score: {score} regions saved
        </p>
      </div>

      <div
        ref={mapRef}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      />

      {/* Game Modal */}
      {showModal && selectedCountry && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: "#1a1a1a",
              borderRadius: "16px",
              padding: "32px",
              maxWidth: "600px",
              width: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
              boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
              position: "relative",
              border: "2px solid #ff4444",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Score Display */}
            <div
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                backgroundColor: "#ff4444",
                color: "white",
                padding: "8px 16px",
                borderRadius: "20px",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              🌱 Saved: {score}
            </div>

            {/* Close Button */}
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                background: "none",
                border: "2px solid #ff4444",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                fontSize: "18px",
                cursor: "pointer",
                color: "#ff4444",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>

            {/* Country Header */}
            <div style={{ marginTop: "40px", textAlign: "center" }}>
              <h2
                style={{
                  margin: "0 0 8px 0",
                  color: "#ff4444",
                  fontSize: "28px",
                  fontWeight: "bold",
                }}
              >
                🌍 {selectedCountry.name}
              </h2>
              <p
                style={{
                  color: "#888",
                  fontSize: "14px",
                  margin: "0 0 24px 0",
                }}
              >
                Coordinates: {selectedCountry.coordinates}
              </p>
            </div>

            {/* Game Content */}
            {gamePhase === "problem" && currentProblem && (
              <div>
                <div
                  style={{
                    backgroundColor: "#ff4444",
                    color: "white",
                    padding: "16px",
                    borderRadius: "12px",
                    marginBottom: "24px",
                    textAlign: "center",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 12px 0",
                      fontSize: "24px",
                      fontWeight: "bold",
                    }}
                  >
                    ⚠️ CRISIS ALERT ⚠️
                  </h3>
                  <h4
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: "20px",
                    }}
                  >
                    {currentProblem.title}
                  </h4>
                </div>

                <div
                  style={{
                    backgroundColor: "#333",
                    padding: "20px",
                    borderRadius: "12px",
                    marginBottom: "24px",
                  }}
                >
                  <p
                    style={{
                      color: "#ffffff",
                      fontSize: "16px",
                      lineHeight: "1.6",
                      margin: 0,
                    }}
                  >
                    {currentProblem.description}
                  </p>
                </div>

                <h4
                  style={{
                    color: "#ff4444",
                    fontSize: "18px",
                    marginBottom: "16px",
                    textAlign: "center",
                  }}
                >
                  Choose your action:
                </h4>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {currentProblem.actions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleActionChoice(action)}
                      style={{
                        backgroundColor: "#444",
                        color: "white",
                        border: "2px solid #666",
                        borderRadius: "12px",
                        padding: "16px",
                        fontSize: "14px",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.3s ease",
                        lineHeight: "1.4",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#555";
                        e.currentTarget.style.borderColor = "#ff4444";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#444";
                        e.currentTarget.style.borderColor = "#666";
                      }}
                    >
                      {`${index + 1}. ${action.text}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Result Phase */}
            {gamePhase === "result" && (
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    backgroundColor: actionResult.includes("SUCCESS")
                      ? "#22c55e"
                      : "#ef4444",
                    color: "white",
                    padding: "24px",
                    borderRadius: "16px",
                    marginBottom: "24px",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 16px 0",
                      fontSize: "24px",
                      fontWeight: "bold",
                    }}
                  >
                    {actionResult.includes("SUCCESS")
                      ? "🎉 MISSION ACCOMPLISHED!"
                      : "💀 MISSION FAILED!"}
                  </h3>
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: "1.6",
                      margin: 0,
                    }}
                  >
                    {actionResult}
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  style={{
                    backgroundColor: "#ff4444",
                    color: "white",
                    border: "none",
                    borderRadius: "12px",
                    padding: "16px 32px",
                    fontSize: "18px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "background-color 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#cc3333";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#ff4444";
                  }}
                >
                  Continue Exploring
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorldMap;
