export const menuPrincipal = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: "Servicios", ruta: "/servicios" },
    { nombre: "Nosotros", ruta: "/nosotros" },
    { nombre: "Contacto", ruta: "/contacto" }
];

export function esActivo(rutaActual: string, rutaEnlace: string) {
    if (rutaEnlace === "/") return rutaActual === "/";
    if (rutaEnlace === "/servicios") {
        return rutaActual === "/servicios" || rutaActual.startsWith("/servicio/") || rutaActual.startsWith("/categoria/");
    }
    if (rutaEnlace === "/nosotros") return rutaActual === "/nosotros";
    if (rutaEnlace === "/contacto") return rutaActual === "/contacto";
    return rutaActual === rutaEnlace;
}
