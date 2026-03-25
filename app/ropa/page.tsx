import Link from "next/link"

export default function Ropa() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: "12px", // separación de bloques
        padding: "12px",
        backgroundColor: "#f5f5f5",
      }}
    >
      
      {/* HOMBRE */}
      <Link href="/ropa/hombre" style={{ flex: 1 }}>
        <div
          style={{
            position: "relative",
            height: "100%",
            overflow: "hidden",
            borderRadius: "15px", // esquinas redondeadas
          }}
        >
          <img
            src="/hombre.jpg"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.85)",
              transition: "all 0.4s ease",
            }}
          />

          <h1
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "white",
              fontSize: "48px",
              letterSpacing: "5px",
              fontWeight: "500",
            }}
          >
            HOMBRE
          </h1>
        </div>
      </Link>

      {/* MUJER  */}
      <Link href="/ropa/mujer" style={{ flex: 1 }}>
        <div
          style={{
            position: "relative",
            height: "100%",
            overflow: "hidden",
            borderRadius: "15px",
          }}
        >
          <img
            src="/mujer.jpg"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.85)",
              transition: "all 0.4s ease",
            }}
          />

          <h1
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "white",
              fontSize: "48px",
              letterSpacing: "5px",
              fontWeight: "500",
            }}
          >
            MUJER
          </h1>
        </div>
      </Link>

    </div>
  )
}