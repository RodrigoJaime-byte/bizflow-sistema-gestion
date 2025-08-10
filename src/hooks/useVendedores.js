import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';

export const useVendedores = () => {
  const [vendedores, setVendedores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar vendedores desde Firebase o localStorage
  const cargarVendedores = async () => {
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
        const q = query(collection(db, 'vendedores'), orderBy('nombre'));
        const querySnapshot = await getDocs(q);
        const vendedoresData = [];
        querySnapshot.forEach((doc) => {
          vendedoresData.push({ id: doc.id, ...doc.data() });
        });
        setVendedores(vendedoresData);
        setError(null);
      } else {
        // Usar localStorage como fuente principal
        const localData = localStorage.getItem('vendedores');
        if (localData) {
          setVendedores(JSON.parse(localData));
        } else {
          setVendedores([]);
        }
        setError(null);
      }
    } catch (err) {
      console.error('Error al cargar vendedores:', err);
      // Fallback a localStorage si Firebase falla
      const localData = localStorage.getItem('vendedores');
      if (localData) {
        setVendedores(JSON.parse(localData));
      } else {
        setVendedores([]);
      }
      setError(null); // No mostrar error si localStorage funciona
    } finally {
      setLoading(false);
    }
  };

  // Agregar vendedor
  const agregarVendedor = async (vendedorData) => {
    try {
      const nuevoVendedor = {
        ...vendedorData,
        fechaCreacion: new Date().toISOString()
      };
      
      // Generar ID único para localStorage
      const vendedorConId = { 
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9), 
        ...nuevoVendedor 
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
        const docRef = await addDoc(collection(db, 'vendedores'), nuevoVendedor);
        vendedorConId.id = docRef.id;
      }
      
      // Actualizar estado local
      setVendedores(prev => [...prev, vendedorConId]);
      
      // Guardar en localStorage
      const nuevosVendedores = [...vendedores, vendedorConId];
      localStorage.setItem('vendedores', JSON.stringify(nuevosVendedores));
      
      return vendedorConId;
    } catch (err) {
      console.error('Error al agregar vendedor:', err);
      // Si Firebase falla, usar solo localStorage
      const vendedorConId = { 
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9), 
        ...vendedorData,
        fechaCreacion: new Date().toISOString()
      };
      
      setVendedores(prev => [...prev, vendedorConId]);
      const nuevosVendedores = [...vendedores, vendedorConId];
      localStorage.setItem('vendedores', JSON.stringify(nuevosVendedores));
      
      return vendedorConId;
    }
  };

  // Eliminar vendedor
  const eliminarVendedor = async (id) => {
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
        await deleteDoc(doc(db, 'vendedores', id));
      }
      
      // Actualizar estado local
      setVendedores(prev => prev.filter(v => v.id !== id));
      
      // Actualizar localStorage
      const vendedoresActualizados = vendedores.filter(v => v.id !== id);
      localStorage.setItem('vendedores', JSON.stringify(vendedoresActualizados));
    } catch (err) {
      console.error('Error al eliminar vendedor:', err);
      // Si Firebase falla, eliminar solo de localStorage
      setVendedores(prev => prev.filter(v => v.id !== id));
      const vendedoresActualizados = vendedores.filter(v => v.id !== id);
      localStorage.setItem('vendedores', JSON.stringify(vendedoresActualizados));
    }
  };

  // Buscar vendedor por ID
  const buscarVendedorPorId = (id) => {
    return vendedores.find(v => v.id === id);
  };

  useEffect(() => {
    cargarVendedores();
  }, []);

  return {
    vendedores,
    loading,
    error,
    agregarVendedor,
    eliminarVendedor,
    buscarVendedorPorId,
    recargar: cargarVendedores
  };
};