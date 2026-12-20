import './App.css'
import Header from './components/layout/Header/Header'
import Table from './components/layout/Table/Table'
import useSolicitudes from './hooks/useSolicitudes'
import { Modal } from './components/ui/Modal/Modal'
import { useState } from 'react'
import Form from './components/layout/Form/Form'
import Swal from 'sweetalert2'
import { obtenerError } from './utils/errores'
import Filters from './components/layout/Filters/Filters'

function App() {

  const { solicitudes, guardarSolicitud, actualizarSolicitud, eliminarSolicitud } = useSolicitudes()
  const [modalAbierto, setModalAbierto] = useState(false)
  const [solicitudEditando, setSolicitudEditando] = useState(null)   // null = creando
  const [estado, setEstado] = useState("")

  const abrirCrear = () => {
    setSolicitudEditando(null)
    setModalAbierto(true)
  }

  const abrirEditar = (solicitud) => {
    setSolicitudEditando(solicitud)
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setSolicitudEditando(null)
  }

  // El mismo formulario sirve para crear y editar: aquí se decide qué servicio usar.
  // Los errores se dejan pasar para que el formulario los muestre.
  const handleGuardar = async (data) => {
    if (solicitudEditando) {
      await actualizarSolicitud(solicitudEditando.id, data)
    } else {
      await guardarSolicitud(data)
    }
  }

  // Pide confirmación, elimina y avisa el resultado
  const handleEliminar = async (solicitud) => {
    const { isConfirmed } = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar esta solicitud?",
      text: `Vas a eliminar la solicitud de ${solicitud.nombre_solicitante}. Esta acción no se puede deshacer.`,
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
      focusCancel: true,
    })
    if (!isConfirmed) return

    try {
      await eliminarSolicitud(solicitud.id)
      Swal.fire({ icon: "success", title: "Solicitud eliminada", timer: 1800, showConfirmButton: false })
    } catch (error) {
      Swal.fire({ icon: "error", title: "No se pudo eliminar", text: obtenerError(error) })
    }
  }

  return (
    <>
      <Header abrirModal={abrirCrear} />
      <div className="containerMain">
        <div className="descripcion">
          <h1>Solicitudes</h1>
          <p>Gestiona las solicitudes que llegan por mensajes y correos, y sigue el estado de cada solicitud.</p>
        </div>
        <Filters estado={estado} cambiarEstado={setEstado}/>
        <Table solicitudes={solicitudes} editarSolicitud={abrirEditar} eliminarSolicitud={handleEliminar} />
        {modalAbierto && (
          <Modal cerrarModal={cerrarModal} title={solicitudEditando ? "Editar solicitud" : "Nueva solicitud"}>
            <Form cerrarModal={cerrarModal} guardarSolicitud={handleGuardar} solicitud_inicial={solicitudEditando} />
          </Modal>
        )}
      </div>
    </>
  )
}

export default App
