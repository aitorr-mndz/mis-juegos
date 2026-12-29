// =========================================================================
// CONEXIÓN EN LA NUBE CON FIREBASE (nube.js)
// =========================================================================
// ⚠️ PEGA AQUÍ EL ENLACE DE TU REALTIME DATABASE (sin barra / al final)
const URL_FIREBASE = "https://mis-juegos-20579-default-rtdb.europe-west1.firebasedatabase.app";
const RUTA_DATOS = `${URL_FIREBASE}/mi_coleccion_privada.json`;

const Nube = {
    async obtenerDatos() {
        try {
            const respuesta = await fetch(RUTA_DATOS);
            if (!respuesta.ok) return null;
            return await respuesta.json();
        } catch (error) {
            console.error("Sin conexión a la nube, usando caché local:", error);
            return null;
        }
    },

    async guardarDatos(datosCompletos) {
        try {
            await fetch(RUTA_DATOS, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosCompletos)
            });
        } catch (error) {
            console.error("Error al sincronizar con la nube:", error);
        }
    }
};
