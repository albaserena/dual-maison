"use client"

import Calendar from "react-calendar"
import { useState } from "react"

export default function PedidosPage() {
  const [date, setDate] = useState<Date>(new Date())
  const [filtro, setFiltro] = useState<string | null>(null)

  // 📦 pedidos
  const pedidos = [
    { id: "#1234", fecha: new Date(2026, 1, 12), estado: "entregado" },
    { id: "#5678", fecha: new Date(2026, 2, 3), estado: "enviado" },
    { id: "#9101", fecha: new Date(2026, 2, 20), estado: "procesando" },
  ]

  // 🔢 contadores
  const procesando = pedidos.filter(p => p.estado === "procesando").length
  const enviado = pedidos.filter(p => p.estado === "enviado").length
  const entregado = pedidos.filter(p => p.estado === "entregado").length

  // 🔍 filtro
  const pedidosFiltrados = filtro
    ? pedidos.filter(p => p.estado === filtro)
    : pedidos

  // 📅 pedidos del día
  const pedidosDelDia = pedidosFiltrados.filter(
    (p) => p.fecha.toDateString() === date.toDateString()
  )

  return (
    <div style={{ padding: "80px 40px", maxWidth: "1100px", margin: "0 auto" }}>
      
      <h1 style={{ marginBottom: "40px", letterSpacing: "4px" }}>
        PEDIDOS
      </h1>

      {/* GRID PRINCIPAL */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr",
          gap: "60px",
          alignItems: "start"
        }}
      >
        
        {/* IZQUIERDA */}
        <div>

          {/* WIDGETS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginBottom: "40px"
            }}
          >
            <div className="widget" onClick={() => setFiltro("procesando")}>
              <p>Procesando</p>
              <strong>{procesando}</strong>
            </div>

            <div className="widget" onClick={() => setFiltro("enviado")}>
              <p>Enviado</p>
              <strong>{enviado}</strong>
            </div>

            <div className="widget" onClick={() => setFiltro("entregado")}>
              <p>Entregado</p>
              <strong>{entregado}</strong>
            </div>

            <div className="widget" onClick={() => setFiltro(null)}>
              <p>Todos</p>
              <strong>{pedidos.length}</strong>
            </div>
          </div>

          {/* LISTA */}
          <div>
            {pedidosDelDia.length > 0 ? (
              pedidosDelDia.map((p) => (
                <div
                  key={p.id}
                  style={{
                    marginBottom: "20px",
                    borderBottom: "1px solid #eee",
                    paddingBottom: "10px"
                  }}
                >
                  <strong>{p.id}</strong> — {p.estado}
                </div>
              ))
            ) : (
              <p>No hay pedidos este día</p>
            )}
          </div>

        </div>

        {/* DERECHA → CALENDARIO */}
        <div style={{ position: "sticky", top: "100px" }}>
          <Calendar
            locale="es-ES"
            value={date}
            onChange={(value) => {
              if (value instanceof Date) setDate(value)
            }}
            tileClassName={({ date }) => {
              const match = pedidos.find(
                (p) =>
                  p.fecha.toDateString() === date.toDateString()
              )
              return match ? "pedido-dia" : null
            }}
          />
        </div>

      </div>
    </div>
  )
}