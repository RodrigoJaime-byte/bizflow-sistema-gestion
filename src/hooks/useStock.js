import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';

export const useStock = () => {
  const [stockItems, setStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar stock desde Firebase o localStorage
  const cargarStock = async () => {
    try {
      setLoading(true);
      
      // Verificar si Firebase está configurado correctamente
      const firebaseConfig = {
        apiKey: "tu-api-key",
        authDomain: "tu-proyecto.firebaseapp.com",
        projectId: "tu-proyecto-id"
      };
      
      const isFirebaseConfigured = !Object.values(firebaseConfig).some(value => 
        value.startsWith('tu-')
      );
      
      if (isFirebaseConfigured) {
        // Intentar cargar desde Firebase
        const q = query(collection(db, 'stock'), orderBy('fecha', 'desc'));
        const querySnapshot = await getDocs(q);
        const stockData = [];
        querySnapshot.forEach((doc) => {
          stockData.push({ id: doc.id, ...doc.data() });
        });
        setStockItems(stockData);
        setError(null);
      } else {
        // Usar localStorage como fuente principal
        const localData = localStorage.getItem('stockItems');
        if (localData) {
          setStockItems(JSON.parse(localData));
        } else {
          setStockItems([]);
        }
        setError(null);
      }
    } catch (err) {
      console.error('Error al cargar stock:', err);
      // Fallback a localStorage si Firebase falla
      const localData = localStorage.getItem('stockItems');
      if (localData) {
        setStockItems(JSON.parse(localData));
      } else {
        setStockItems([]);
      }
      setError(null); // No mostrar error si localStorage funciona
    } finally {
      setLoading(false);
    }
  };

  // Agregar item de stock
  const agregarStock = async (stockData) => {
    try {
      const nuevoStock = {
        ...stockData,
        subtotal: stockData.cantidad * stockData.precio,
        fecha: new Date().toISOString()
      };
      
      // Generar ID único para localStorage
      const stockConId = { 
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9), 
        ...nuevoStock 
      };
      
      // Verificar si Firebase está configurado
      const firebaseConfig = {
        apiKey: "tu-api-key",
        authDomain: "tu-proyecto.firebaseapp.com",
        projectId: "tu-proyecto-id"
      };
      
      const isFirebaseConfigured = !Object.values(firebaseConfig).some(value => 
        value.startsWith('tu-')
      );
      
      if (isFirebaseConfigured) {
        // Intentar guardar en Firebase
        const docRef = await addDoc(collection(db, 'stock'), nuevoStock);
        stockConId.id = docRef.id;
      }
      
      // Actualizar estado local
      setStockItems(prev => [stockConId, ...prev]);
      
      // Guardar en localStorage
      const nuevoStockItems = [stockConId, ...stockItems];
      localStorage.setItem('stockItems', JSON.stringify(nuevoStockItems));
      
      return stockConId;
    } catch (err) {
      console.error('Error al agregar stock:', err);
      // Si Firebase falla, usar solo localStorage
      const stockConId = { 
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9), 
        ...stockData,
        subtotal: stockData.cantidad * stockData.precio,
        fecha: new Date().toISOString()
      };
      
      setStockItems(prev => [stockConId, ...prev]);
      const nuevoStockItems = [stockConId, ...stockItems];
      localStorage.setItem('stockItems', JSON.stringify(nuevoStockItems));
      
      return stockConId;
    }
  };

  // Eliminar item de stock
  const eliminarStock = async (id) => {
    try {
      // Verificar si Firebase está configurado
      const firebaseConfig = {
        apiKey: "tu-api-key",
        authDomain: "tu-proyecto.firebaseapp.com",
        projectId: "tu-proyecto-id"
      };
      
      const isFirebaseConfigured = !Object.values(firebaseConfig).some(value => 
        value.startsWith('tu-')
      );
      
      if (isFirebaseConfigured) {
        // Intentar eliminar de Firebase
        await deleteDoc(doc(db, 'stock', id));
      }
      
      // Actualizar estado local
      setStockItems(prev => prev.filter(s => s.id !== id));
      
      // Actualizar localStorage
      const stockActualizado = stockItems.filter(s => s.id !== id);
      localStorage.setItem('stockItems', JSON.stringify(stockActualizado));
    } catch (err) {
      console.error('Error al eliminar stock:', err);
      // Si Firebase falla, eliminar solo de localStorage
      setStockItems(prev => prev.filter(s => s.id !== id));
      const stockActualizado = stockItems.filter(s => s.id !== id);
      localStorage.setItem('stockItems', JSON.stringify(stockActualizado));
    }
  };

  // Calcular total del stock
  const calcularTotalStock = () => {
    return stockItems.reduce((total, item) => total + item.subtotal, 0);
  };

  // Filtrar stock por vendedor
  const filtrarPorVendedor = (vendedorId) => {
    return stockItems.filter(item => item.vendedorId === vendedorId);
  };

  // Calcular subtotal automáticamente
  const calcularSubtotal = (cantidad, precio) => {
    return cantidad * precio;
  };

  useEffect(() => {
    cargarStock();
  }, []);

  return {
    stockItems,
    loading,
    error,
    agregarStock,
    eliminarStock,
    calcularTotalStock,
    filtrarPorVendedor,
    calcularSubtotal,
    recargar: cargarStock
  };
};