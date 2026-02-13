import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import Carga from './Carga';
import Contactos, { type Contacto } from './Contactos';
import Nuevo from './Nuevo';

const MainApp: React.FC = () => {
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const datosIniciales: Contacto[] = [
        { id: 1, nombre: "Hernando Morales", telefono: "3001234567" },
        { id: 2, nombre: "Gustavo Rojas", telefono: "33331234567" }
      ];
      setContactos(datosIniciales);
      setCargando(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const agregarContacto = (nuevo: Omit<Contacto, 'id'>) => {
    const contactoConId: Contacto = {
      ...nuevo,
      id: Date.now() 
    };
    setContactos([...contactos, contactoConId]);
  };

  const eliminarContacto = (id: number) => {
    const filtrados = contactos.filter(c => c.id !== id);
    setContactos(filtrados);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Challenge01_solucion</h1>
      <hr />
      
      {cargando ? (
        <Carga />
      ) : (
        <>
          <Nuevo onAgregar={agregarContacto} />
          <Contactos 
            contactos={contactos} 
            onEliminar={eliminarContacto} 
          />
        </>
      )}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MainApp />
  </React.StrictMode>
);