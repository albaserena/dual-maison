import Link from "next/link"

export default function Home() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* menú lateral */}
      <div
        style={{
          width: "240px",
          backgroundColor: "#f5f5dc",
          padding: "40px 25px",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          borderRight: "1px solid #ddd",
        }}
      >
        <h2
          style={{
            fontSize: "30px",
            marginBottom: "40px",
            letterSpacing: "4px",
          }}
        >
          DUAL MAISON
        </h2>

        <Link href="/" className="menu-link">INICIO</Link>
        <Link href="/ropa" className="menu-link">ROPA</Link>
        <Link href="/complementos" className="menu-link">COMPLEMENTOS</Link>
        <Link href="/cuenta" className="menu-link">MI CUENTA</Link>
        <Link href="/pedidos" className="menu-link">PEDIDOS</Link>
        
      </div>

      {/* fondo de inicio */}
      <div style={{ flex: 1 }}>
        <img
          src="/inicio.jpg"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

    </div>
  )
}