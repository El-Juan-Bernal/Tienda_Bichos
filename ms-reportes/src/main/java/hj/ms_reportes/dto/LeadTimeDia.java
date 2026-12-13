package hj.ms_reportes.dto;

/** Lead time promedio (en segundos) de los pedidos entregados en un día. */
public record LeadTimeDia(String dia, long pedidos, double segundosPromedio) {}

