import './App.css'
import Header from './components/layout/Header/Header'
import Table from './components/layout/Table/Table'
import useSolicitudes from './hooks/useSolicitudes'

function App() {

  const {solicitudes} = useSolicitudes()

  return (
    <>
      <Header />
      <div className="containerMain">
        <div className="descripcion">
          <h1>Solicitudes</h1>
          <p>Gestiona las solicitudes que llegan por mensajes y correos, y sigue el estado de cada solicitud.</p>
        </div>
        <Table solicitudes={solicitudes}/>
      </div>
    </>
  )
}

export default App
