import React, { useState } from 'react';
import type { Contacto } from './Contactos';

interface Props {
  onAgregar: (contacto: Omit<Contacto, 'id'>) => void;
}

const Nuevo: React.FC<Props> = ({ onAgregar }) => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nombre && telefono) {
      onAgregar({ nombre, telefono });
      setNombre('');
      setTelefono('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-contact-form">
      <h3>Agregar Nuevo Contacto</h3>
      <input 
        type="text" 
        placeholder="Nombre" 
        value={nombre} 
        onChange={(e) => setNombre(e.target.value)} 
      />
      <input 
        type="text" 
        placeholder="Teléfono" 
        value={telefono} 
        onChange={(e) => setTelefono(e.target.value)} 
      />
      <button type="submit">Guardar Contacto</button>
    </form>
  );
};

export default Nuevo;