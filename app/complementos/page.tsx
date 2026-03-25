export default function Complementos() {
  const items = [
    { nombre: "BOLSOS", img: "/complementos/bolsos.jpg" },
    { nombre: "CINTURONES", img: "/complementos/cinturones.jpg" },
    { nombre: "FRAGANCIAS", img: "/complementos/fragancias.jpg" },
    { nombre: "GORROS", img: "/complementos/gorros.jpg" },
    { nombre: "JOYERÍA", img: "/complementos/pulserasycollares.jpg" },
    { nombre: "GAFAS", img: "/complementos/gafas.jpg" },
    { nombre: "RELOJES", img: "/complementos/relojes.jpg" },
    { nombre: "PAÑUELOS", img: "/complementos/pañuelos.jpg" },
    { nombre: "ZAPATOS", img: "/complementos/zapatos.jpg" }
    
  ]

  return (
    <div style={{ padding: "40px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      
      <h1 style={{ marginBottom: "40px", letterSpacing: "4px" }}>
        COMPLEMENTOS
      </h1>

      <div className="grid-complementos">
        {items.map((item, index) => (
          <div key={index} className="item-complemento">
            <img src={item.img} />
            <h2>{item.nombre}</h2>
          </div>
        ))}
      </div>

    </div>
  )
}