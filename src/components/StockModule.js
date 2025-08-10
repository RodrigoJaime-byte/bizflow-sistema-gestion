import React, { useState, useEffect } from 'react';
import { useStock } from '../hooks/useStock';
import { useVendedores } from '../hooks/useVendedores';
import './StockModule.css';

const StockModule = () => {
  const { stockItems, loading, error, agregarStock, eliminarStock, calcularSubtotal } = useStock();
  const { vendedores } = useVendedores();
  const [formData, setFormData] = useState({
    producto: '',
    vendedorId: '',
    cantidad: '',
    precio: '',
    subtotal: 0
  });
  const [formErrors, setFormErrors] = useState({});

  // Calcular subtotal automáticamente
  useEffect(() => {
    const cantidad = parseFloat(formData.cantidad) || 0;
    const precio = parseFloat(formData.precio) || 0;
    const subtotal = calcularSubtotal(cantidad, precio);
    setFormData(prev => ({ ...prev, subtotal }));
  }, [formData.cantidad, formData.precio, calcularSubtotal]);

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
    
    if (!formData.producto.trim()) {
      errors.producto = 'El producto es requerido';
    }
    
    if (!formData.vendedorId) {
      errors.vendedorId = 'Debe seleccionar un vendedor';
    }
    
    if (!formData.cantidad.trim()) {
      errors.cantidad = 'La cantidad es requerida';
    } else if (isNaN(formData.cantidad) || parseInt(formData.cantidad) <= 0) {
      errors.cantidad = 'La cantidad debe ser un número entero positivo';
    }
    
    if (!formData.precio.trim()) {
      errors.precio = 'El precio es requerido';
    } else if (isNaN(formData.precio) || parseFloat(formData.precio) <= 0) {
      errors.precio = 'El precio debe ser un número positivo';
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
      await agregarStock({
        producto: formData.producto.trim(),
        vendedorId: formData.vendedorId,
        cantidad: parseInt(formData.cantidad),
        precio: parseFloat(formData.precio)
      });
      
      // Limpiar formulario
      setFormData({
        producto: '',
        vendedorId: '',
        cantidad: '',
        precio: '',
        subtotal: 0
      });
      setFormErrors({});
      
      alert('Stock agregado exitosamente');
    } catch (err) {
      alert('Error al agregar stock');
    }
  };

  // Manejar eliminación
  const handleEliminar = async (id, producto) => {
    if (window.confirm(`¿Estás seguro de eliminar el producto ${producto}?`)) {
      try {
        await eliminarStock(id);
        alert('Stock eliminado exitosamente');
      } catch (err) {
        alert('Error al eliminar stock');
      }
    }
  };

  // Obtener nombre del vendedor
  const obtenerNombreVendedor = (vendedorId) => {
    const vendedor = vendedores.find(v => v.id === vendedorId);
    return vendedor ? vendedor.nombre : 'Vendedor no encontrado';
  };

  // Calcular total general
  const totalGeneral = stockItems.reduce((total, item) => total + item.subtotal, 0);

  if (loading) {
    return <div className="loading">Cargando stock...</div>;
  }

  return (
    <div className="stock-module">
      <h2><i className="fas fa-boxes"></i> Control de Inventario</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      {/* Formulario */}
      <form onSubmit={handleSubmit} className="stock-form">
        <div className="form-group">
          <label htmlFor="producto">
            <i className="fas fa-box"></i> Producto:
          </label>
          <input
            type="text"
            id="producto"
            name="producto"
            value={formData.producto}
            onChange={handleInputChange}
            className={formErrors.producto ? 'error' : ''}
            placeholder="Nombre del artículo"
          />
          {formErrors.producto && <span className="error-text">{formErrors.producto}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="vendedorId">
            <i className="fas fa-user"></i> Vendedor:
          </label>
          <select
            id="vendedorId"
            name="vendedorId"
            value={formData.vendedorId}
            onChange={handleInputChange}
            className={formErrors.vendedorId ? 'error' : ''}
          >
            <option value="">Asignar responsable</option>
            {vendedores.map((vendedor) => (
              <option key={vendedor.id} value={vendedor.id}>
                {vendedor.nombre} - DNI: {vendedor.dni}
              </option>
            ))}
          </select>
          {formErrors.vendedorId && <span className="error-text">{formErrors.vendedorId}</span>}
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="cantidad">
              <i className="fas fa-sort-numeric-up"></i> Cantidad:
            </label>
            <input
              type="number"
              id="cantidad"
              name="cantidad"
              value={formData.cantidad}
              onChange={handleInputChange}
              className={formErrors.cantidad ? 'error' : ''}
              placeholder="Unidades"
              min="1"
              step="1"
            />
            {formErrors.cantidad && <span className="error-text">{formErrors.cantidad}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="precio">
              <i className="fas fa-dollar-sign"></i> Precio:
            </label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleInputChange}
              className={formErrors.precio ? 'error' : ''}
              placeholder="Valor unitario"
              min="0"
              step="0.01"
            />
            {formErrors.precio && <span className="error-text">{formErrors.precio}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="subtotal">
              <i className="fas fa-calculator"></i> Subtotal:
            </label>
            <input
              type="number"
              id="subtotal"
              name="subtotal"
              value={formData.subtotal.toFixed(2)}
              readOnly
              className="readonly"
            />
          </div>
        </div>
        
        <button type="submit" className="btn-primary">
          <i className="fas fa-plus"></i> Registrar Producto
        </button>
      </form>
      
      {/* Tabla de stock */}
      <div className="stock-table-container">
        <div className="table-header">
          <h3>Catálogo de Productos ({stockItems.length} artículos)</h3>
          <div className="total-general">
            <strong>Total General: ${totalGeneral.toLocaleString()}</strong>
          </div>
        </div>
        
        {stockItems.length === 0 ? (
          <p className="no-data">El inventario está vacío</p>
        ) : (
          <table className="stock-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Vendedor</th>
                <th>Cantidad</th>
                <th>Precio Unit.</th>
                <th>Subtotal</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {stockItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.producto}</td>
                  <td>{obtenerNombreVendedor(item.vendedorId)}</td>
                  <td>{item.cantidad}</td>
                  <td>${item.precio.toLocaleString()}</td>
                  <td className="subtotal">${item.subtotal.toLocaleString()}</td>
                  <td>{new Date(item.fecha).toLocaleDateString()}</td>
                  <td>
                    <button
                      onClick={() => handleEliminar(item.id, item.producto)}
                      className="btn-danger"
                      title="Eliminar producto"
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

export default StockModule;