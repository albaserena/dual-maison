import styles from "./cuenta.module.css"

export default function CuentaPage() {
  return (
    <div className={styles.container}>
      
      {/* HEADER */}
      <div className={styles.header}>
        <h1>MI CUENTA</h1>

        <div className={styles.headerRow}>
          <div>
            <p className={styles.name}>Alba Pérez</p>
            <p className={styles.email}>alba@email.com</p>
          </div>

          <div className={styles.actions}>
            <button>Editar perfil</button>
            <button>Cerrar sesión</button>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className={styles.gridCuenta}>

        {/* HISTORIAL */}
        <div className={styles.cardCuenta}>
          <h2>Historial de compras</h2>

          <div className={styles.historialContent}>
            <div>
              <div className={styles.pedido}>
                <span>#1234</span>
                <span>12 Feb</span>
                <span className={styles.estadoFinalizado}>Entregado</span>
              </div>

              <div className={styles.pedido}>
                <span>#5678</span>
                <span>3 Mar</span>
                <span className={styles.estadoFinalizado}>Entregado</span>
              </div>

              <div className={styles.pedido}>
                <span>#9101</span>
                <span>20 Mar</span>
                <span className={styles.estadoPendiente}>En camino</span>
              </div>

              <button className={styles.link}>Ver todos los pedidos</button>
            </div>
          </div>
        </div>

        {/* DATOS */}
        <div className={styles.cardCuenta}>
          <h2>Datos personales</h2>
          <p>Nombre: Alba Pérez</p>
          <p>Email: alba@email.com</p>
          <p>Teléfono: +34 600 000 000</p>
          <button className={styles.link}>Editar datos</button>
        </div>

        {/* DIRECCIONES */}
        <div className={styles.cardCuenta}>
          <h2>Direcciones</h2>
          <p>Calle Gran Vía 123, Madrid</p>
          <button className={styles.link}>Gestionar direcciones</button>
        </div>

        {/* PAGOS */}
        <div className={styles.cardCuenta}>
          <h2>Métodos de pago</h2>
          <p>*****4242</p>
          <button className={styles.link}>Gestionar métodos de pago</button>
        </div>

        {/* UBICACIÓN */}
        <div className={styles.cardCuenta}>
          <h2>Nuestras tiendas y horarios</h2>

          <div className={styles.locationContent}>
            
            <div className={styles.locationInfo}>
              <p>Calle Gran Vía 123</p>
              <p>Madrid, España</p>
              <p>Lunes - Sábado: 10:00 - 21:00</p>

              <button className={styles.link}>
                Ver en Google Maps
              </button>
            </div>

            <div className={styles.mapContainer}>
              <iframe
                src="https://www.google.com/maps?q=Gran+Via+Madrid&output=embed"
                loading="lazy"
                className={styles.map}
              ></iframe>
            </div>

          </div>
        </div>

        {/* SOPORTE */}
        <div className={`${styles.cardCuenta} ${styles.fullWidth}`}>
          <h2>Soporte</h2>
          <p>¿Necesitas ayuda con tu cuenta o pedidos?</p>
          <button className={styles.link}>Contactar</button>
        </div>

      </div>
    </div>
  )
}