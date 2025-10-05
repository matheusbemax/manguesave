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
      }}
      onClick={() => {
        navigate("/alex-story");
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
        <source src="/vi.mp4" type="video/mp4" />
      </video>

      {/* Nomes dos personagens */}
      <div
        style={{
          position: "absolute",
          top: "60%",
          left: "10%",
          right: "0",
          transform: "translateY(-50%)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "0 10%",
          zIndex: 10,
        }}
      >
        {/* Personagem da esquerda - ALEX */}
        <div
          style={{
            textAlign: "center",
            alignSelf: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "transparent",
              width: "100%",
              height: "100%",
              display: "flex",
              position: "relative",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/alex-story");
            }}
          ></div>
        </div>

        {/* Personagem do centro - MAYA */}
        <div
          style={{
            textAlign: "center",
            alignSelf: "flex-end",
          }}
        >
          <div
            style={{
              backgroundColor: "transparent",
              width: 400,
              height: 500,
              display: "flex",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/alex-story");
            }}
          ></div>
        </div>

        {/* Personagem da direita - ZION */}
        <div
          style={{
            textAlign: "center",
            alignSelf: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "transparent",
              width: 400,
              height: 500,
              display: "flex",
              cursor: "pointer",
            }}
            onClick={() => {
              navigate("/alex-story");
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelection;
