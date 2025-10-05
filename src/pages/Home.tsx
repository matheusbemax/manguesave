import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: "url('/image-2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100vw",
          height: "100vh",
          backgroundImage: "url('/aa.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Botão pixelizado igual ao da imagem */}
        <Link
          to="/characters"
          style={{
            display: "inline-block",
            backgroundColor: "#FFD700",
            color: "#000000",
            padding: "16px 40px",
            fontSize: "24px",
            fontWeight: "bold",
            textDecoration: "none",
            border: "4px solid #000000",
            borderRadius: "0px", // Sem bordas arredondadas para look pixelizado
            boxShadow: "4px 4px 0px #000000", // Sombra pixelizada
            textTransform: "uppercase",
            letterSpacing: "2px",
            fontFamily: "monospace", // Fonte pixelizada
            cursor: "pointer",
            marginTop: "10rem",
            transition: "all 0.1s ease",
            imageRendering: "pixelated", // Renderização pixelizada
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#FFA500";
            e.currentTarget.style.transform = "translate(2px, 2px)";
            e.currentTarget.style.boxShadow = "2px 2px 0px #000000";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#FFD700";
            e.currentTarget.style.transform = "translate(0px, 0px)";
            e.currentTarget.style.boxShadow = "4px 4px 0px #000000";
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.transform = "translate(4px, 4px)";
            e.currentTarget.style.boxShadow = "0px 0px 0px #000000";
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.transform = "translate(2px, 2px)";
            e.currentTarget.style.boxShadow = "2px 2px 0px #000000";
          }}
        >
          LET'S PLAY!
        </Link>
      </div>
    </div>
  );
};

export default Home;
