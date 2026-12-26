
export const categorias = [
    {
        nombre: "Latonería",
        slug: "latoneria",
        descripcion: "Servicios de reparación de carrocerías."
    },
    {
        nombre: "Pintura",
        slug: "pintura",
        descripcion: "Servicios de pintura automotriz."
    },
    {
        nombre: "Restauración",
        slug: "restauracion",
        descripcion: "Servicios de restauración de vehículos."
    }
];

export interface Servicio {
    id: number;
    nombre: string;
    categoria: string;
    categoriaSlug: string;
    descripcion: string;
    imagen: string;
}

export const servicios: Servicio[] = [
    {
        id: 1,
        nombre: "Reparación de golpes",
        categoria: "Latonería",
        categoriaSlug: "latoneria",
        descripcion: "Reparamos golpes, abolladuras y daños en la carrocería de tu vehículo.",
        imagen: "/images/latoneria.jpg"
    },
    {
        id: 2,
        nombre: "Pintura automotriz",
        categoria: "Pintura",
        categoriaSlug: "pintura",
        descripcion: "Pintura profesional con acabados de excelente calidad.",
        imagen: "/images/pintura.jpg"
    },
    {
        id: 3,
        nombre: "Restauración de vehículos",
        categoria: "Restauración",
        categoriaSlug: "restauracion",
        descripcion: "Recuperamos la apariencia original de tu vehículo.",
        imagen: "/images/restauracion.jpg"
    },
    {
        id: 4,
        nombre: "Enderezado de carrocería",
        categoria: "Latonería",
        categoriaSlug: "latoneria",
        descripcion: "Corregimos deformaciones y daños estructurales de la carrocería.",
        imagen: "/images/enderezado.jpg"
    },
    {
        id: 5,
        nombre: "Pulido y abrillantado",
        categoria: "Pintura",
        categoriaSlug: "pintura",
        descripcion: "Mejoramos el brillo y la apariencia de la pintura de tu vehículo.",
        imagen: "/images/pulido.jpg"
    },
    {
        id: 6,
        nombre: "Reparación de parachoques",
        categoria: "Latonería",
        categoriaSlug: "latoneria",
        descripcion: "Reparamos daños y deformaciones en los parachoques.",
        imagen: "/images/parachoques.jpg"
    },
    {
        id: 7,
        nombre: "Reparación de puertas y guardafangos",
        categoria: "Latonería",
        categoriaSlug: "latoneria",
        descripcion: "Recuperamos la forma y alineación de puertas y guardafangos afectados por golpes.",
        imagen: "/images/latoneria.jpg"
    },
    {
        id: 8,
        nombre: "Pintura de piezas y retoques",
        categoria: "Pintura",
        categoriaSlug: "pintura",
        descripcion: "Realizamos retoques y pintura de piezas para lograr un acabado uniforme.",
        imagen: "/images/pintura.jpg"
    }
];
