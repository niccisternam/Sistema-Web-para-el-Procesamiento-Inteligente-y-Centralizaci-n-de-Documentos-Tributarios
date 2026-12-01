import type { Direccion } from "@/api/dashboard.api";

export const DIRECCIONES: ReadonlyArray<{ valor: Direccion; etiqueta: string }> = [
  { valor: "COMPRA", etiqueta: "Compras" },
  { valor: "VENTA", etiqueta: "Ventas" },
  { valor: "TODAS", etiqueta: "Ambas" },
];

export type TextosDireccion = {
  /** Título del gráfico mensual. */
  mensual: string;
  /** Etiqueta accesible del gráfico mensual. */
  ariaMensual: string;
  /** Subtítulo del encabezado del dashboard. */
  subtitulo: string;
  /** Título del ranking de contrapartes. */
  contrapartes: string;
  /** Título del indicador de totales. */
  total: string;
  /** Título del indicador de productos. */
  productos: string;
};

export const TEXTOS_DIRECCION: Record<Direccion, TextosDireccion> = {
  COMPRA: {
    mensual: "Compras por mes",
    ariaMensual: "Compras mensuales",
    subtitulo: "Compras confirmadas, proveedores y pagos pendientes en un solo vistazo.",
    contrapartes: "Principales proveedores",
    total: "Total de compras",
    productos: "Productos y servicios",
  },
  VENTA: {
    mensual: "Ventas por mes",
    ariaMensual: "Ventas mensuales",
    subtitulo: "Ventas confirmadas, clientes y pagos pendientes en un solo vistazo.",
    contrapartes: "Principales clientes",
    total: "Total de ventas",
    productos: "Productos y servicios",
  },
  TODAS: {
    mensual: "Compras y ventas por mes",
    ariaMensual: "Compras y ventas mensuales",
    subtitulo: "Compras y ventas confirmadas, contrapartes y pagos pendientes en un solo vistazo.",
    contrapartes: "Principales proveedores y clientes",
    total: "Total de compras y ventas",
    productos: "Productos y servicios",
  },
};
