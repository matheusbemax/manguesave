import { useNavigate } from "react-router-dom";

const CharacterSelection = () => {
  const navigate = useNavigate();
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={() => {
        navigate("/map");
      }}
    >
      {/* Vídeo de background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      >
        <source src="/v3.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default CharacterSelection;
