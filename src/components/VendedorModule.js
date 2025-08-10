import React, { useState } from 'react';
import { useVendedores } from '../hooks/useVendedores';
import './VendedorModule.css';

const VendedorModule = () => {
  const { vendedores, loading, error, agregarVendedor, eliminarVendedor } = useVendedores();
  const [formData, setFormData] = useState({
    nombre: '',
    dni: '',
    sueldo: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Manejar cambios en el formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validar formulario
  const validarFormulario = () => {
    const errors = {};
    
    if (!formData.nombre.trim()) {
      errors.nombre = 'El nombre es requerido';
    }
    
    if (!formData.dni.trim()) {
      errors.dni = 'El DNI es requerido';
    } else if (!/^\d{8}$/.test(formData.dni)) {
      errors.dni = 'El DNI debe tener 8 dígitos';
    }
    
    if (!formData.sueldo.trim()) {
      errors.sueldo = 'El sueldo es requerido';
    } else if (isNaN(formData.sueldo) || parseFloat(formData.sueldo) <= 0) {
      errors.sueldo = 'El sueldo debe ser un número positivo';
    }
    
    // Verificar DNI duplicado
    const dniExiste = vendedores.some(v => v.dni === formData.dni);
    if (dniExiste) {
      errors.dni = 'Ya existe un vendedor con este DNI';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }
    
    try {
      await agregarVendedor({
        nombre: formData.nombre.trim(),
        dni: formData.dni.trim(),
        sueldo: parseFloat(formData.sueldo)
      });
      
      // Limpiar formulario
      setFormData({ nombre: '', dni: '', sueldo: '' });
      setFormErrors({});
      
      alert('Vendedor agregado exitosamente');
    } catch (err) {
      alert('Error al agregar vendedor');
    }
  };

  // Manejar eliminación
  const handleEliminar = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de eliminar al vendedor ${nombre}?`)) {
      try {
        await eliminarVendedor(id);
        alert('Vendedor eliminado exitosamente');
      } catch (err) {
        alert('Error al eliminar vendedor');
      }
    }
  };

  if (loading) {
    return <div className="loading">Cargando vendedores...</div>;
  }

  return (
    <div className="vendedor-module">
      <h2><i className="fas fa-users"></i> Equipo Comercial</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      {/* Formulario */}
      <form onSubmit={handleSubmit} className="vendedor-form">
        <div className="form-group">
          <label htmlFor="nombre">
            <i className="fas fa-user"></i> Nombre:
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleInputChange}
            className={formErrors.nombre ? 'error' : ''}
            placeholder="Nombre completo"
          />
          {formErrors.nombre && <span className="error-text">{formErrors.nombre}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="dni">
            <i className="fas fa-id-card"></i> DNI:
          </label>
          <input
            type="text"
            id="dni"
            name="dni"
            value={formData.dni}
            onChange={handleInputChange}
            className={formErrors.dni ? 'error' : ''}
            placeholder="Documento de identidad"
            maxLength="8"
          />
          {formErrors.dni && <span className="error-text">{formErrors.dni}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="sueldo">
            <i className="fas fa-dollar-sign"></i> Sueldo:
          </label>
          <input
            type="number"
            id="sueldo"
            name="sueldo"
            value={formData.sueldo}
            onChange={handleInputChange}
            className={formErrors.sueldo ? 'error' : ''}
            placeholder="Salario mensual"
            min="0"
            step="0.01"
          />
          {formErrors.sueldo && <span className="error-text">{formErrors.sueldo}</span>}
        </div>
        
        <button type="submit" className="btn-primary">
          <i className="fas fa-plus"></i> Registrar Empleado
        </button>
      </form>
      
      {/* Tabla de vendedores */}
      <div className="vendedores-table-container">
        <h3>Personal Activo ({vendedores.length})</h3>
        {vendedores.length === 0 ? (
          <p className="no-data">No hay empleados registrados en el sistema</p>
        ) : (
          <table className="vendedores-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>DNI</th>
                <th>Sueldo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vendedores.map((vendedor) => (
                <tr key={vendedor.id}>
                  <td>{vendedor.nombre}</td>
                  <td>{vendedor.dni}</td>
                  <td>${vendedor.sueldo.toLocaleString()}</td>
                  <td>
                    <button
                      onClick={() => handleEliminar(vendedor.id, vendedor.nombre)}
                      className="btn-danger"
                      title="Eliminar vendedor"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default VendedorModule;