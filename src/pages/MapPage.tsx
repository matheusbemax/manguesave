import WorldMap from "../components/WorldMap";

const MapPage = () => {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        background: "#006994",
        position: "relative",
      }}
    >
      <WorldMap />
    </div>
  );
};

export default MapPage;
