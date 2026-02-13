import React from 'react';

export interface Contacto {
  id: number;
  nombre: string;
  telefono: string;
}

interface Props {
  contactos: Contacto[];
  onEliminar: (id: number) => void;
}

const Contactos: React.FC<Props> = ({ contactos, onEliminar }) => {
  return (
    <div className="losContactos">
      <h2>Lista de Contactos</h2>
      {contactos.length === 0 ? (
        <p>En el momento no hay contactos en esta BD.</p>
      ) : (
        <ul>
          {contactos.map((contacto) => (
            <li key={contacto.id}>
              Nombre: {contacto.nombre} | Contacto: {contacto.telefono} | <button onClick={() => onEliminar(contacto.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Contactos;