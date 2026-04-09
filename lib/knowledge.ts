export interface KnowledgeFile {
  id: string;
  title: string;
  emoji: string;
  description: string;
  content: string;
}

export const knowledgeFiles: KnowledgeFile[] = [
  {
    id: "pm-context",
    title: "PM Context",
    emoji: "🧠",
    description: "El cerebro. Producto, segmentos, métricas, estado.",
    content: `# pm-context.md — Desky Product Brain
_Última actualización: Abril 2026_

---

## El producto

**Desky** es una plataforma SaaS de reservas de espacios de trabajo flexible (coworkings, oficinas privadas, salas de reunión) para LATAM. Opera en Argentina, México y Chile. Permite reservar sin contratos fijos, pagando por uso.

Tiene dos productos:

**Plataforma core** — reservas de espacios para usuarios finales y empresas. Es el producto maduro, con usuarios reales y revenue activo.

**Office Manager (OM)** — producto más nuevo que permite a empresas gestionar sus propias oficinas internas (zonas, salas, escritorios). Está en producción pero sin usuarios reales todavía. La comercialización depende de ventas vía LinkedIn.

---

## Segmentos

**Freelancers / nómadas digitales** — alto volumen, bajo LTV. Reservan por su cuenta, proceso más self-service.

**Empresas (RRHH / Finanzas)** — menor volumen, mayor revenue y LTV. Necesitan control, reportes y gestión de equipos.

**Coworkings partner** — oferta del lado de la oferta. Tienen capacidad ociosa que Desky ayuda a monetizar.

---

## Métricas críticas

**Conversión a primera reserva** — métrica central de activación. ~90% de los usuarios que reservan lo hacen el mismo día que se registran.

**TTV (Time to Value)** — objetivo: ≤ 5 días. En Q1 2026 estuvo por encima del target.

**Recurrencia** — hoy es baja. Es la métrica de largo plazo más importante.

---

## Estado Q1 2026

Cuatro features lanzadas con adopción cero: reserva compuesta, workspace intelligence, link de pago, analytics.

TTV por encima del target.

Office Manager MVP cubrió 5 flujos core. 30 respuestas de survey — insuficientes para validación.

---

## Objetivos Q2 2026

**Objetivo 1** — Fortalecer validación de Office Manager: 60 respuestas de survey con señal accionable por flujo MVP.

**Objetivo 2** — Entender por qué usuarios con intención real no convierten. Dos patrones: abandono en checkout en método de pago, y registros que nunca llevan a reserva.

---

## Hipótesis principal de no-conversión

Los usuarios usan Desky como catálogo de precios antes de ir directo al cowork por WhatsApp.

---

## Principios

La conversión mejora cuando se eliminan pasos, no cuando se agregan features.

Same-day conversion no es el problema. El problema está en la fractura entre registro y primera reserva.

Los objetivos deben ser 100% owned por producto — no proxies de resultados cross-funcionales.`
  },
  {
    id: "okrs",
    title: "OKRs Q2 2026",
    emoji: "🎯",
    description: "Objetivos y key results del quarter.",
    content: `# okrs.md — OKRs Q2 2026
_Última actualización: Abril 2026_

---

## Objetivo 1 — Fortalecer la validación de Office Manager

**¿Por qué?** Q1 terminó con 30 respuestas de survey — insuficientes para tener señal accionable por flujo MVP. 60 es el umbral mínimo para poder tomar decisiones de construcción con evidencia.

**Key Results:**

KR1.1 — Alcanzar 60 respuestas de survey de Office Manager (desde 30 en Q1).
KR1.2 — Obtener señal accionable para cada uno de los 5 flujos MVP cubiertos.
KR1.3 — Identificar al menos 1 flujo con validación suficiente para avanzar a construcción, o 1 flujo con evidencia clara de descarte.

---

## Objetivo 2 — Entender por qué usuarios con intención real no convierten

**¿Por qué?** Hay dos patrones documentados de no-conversión que no tienen explicación validada. Sin entender la causa raíz, cualquier intervención es un disparo al aire.

**Key Results:**

KR2.1 — Documentar y testear al menos 2 hipótesis sobre el abandono en el paso de método de pago.
KR2.2 — Documentar y testear al menos 2 hipótesis sobre registros que nunca llevan a una reserva.
KR2.3 — Concluir con una hipótesis principal validada o descartada con evidencia para cada patrón.

---

## Lo que NO es objetivo de Q2

Aumentar la adopción de las 4 features con cero uso en Q1.
Escalar Office Manager — el objetivo es validación, no crecimiento.
Mejorar TTV como objetivo principal — se monitorea como métrica de salud.`
  },
  {
    id: "hypotheses",
    title: "Hipótesis",
    emoji: "🔬",
    description: "Hipótesis de no-conversión con estado de validación.",
    content: `# hypotheses.md — Hipótesis de no-conversión
_Última actualización: Abril 2026_

---

## Patrón A — Abandono en checkout (paso de método de pago)

Usuarios que llegan al paso de método de pago y no completan la reserva. Hay un set de usuarios nombrados documentados.

**H-A1 (principal)** — Los usuarios usan Desky como catálogo de precios y van directo al cowork por WhatsApp. El abandono no es fricción técnica sino sustitución por canal alternativo.

**H-A2** — Déficit de confianza en el momento de compromiso de pago.

**H-A3** — Impacto residual del bug de carga de tarjeta de febrero 2026 (ya corregido técnicamente, pero el comportamiento puede persistir).

**H-A4** — Propuesta de valor débil vs. reserva directa por WhatsApp.

**Estado:** Sin validación. Hipótesis documentadas, pendiente de testeo.

---

## Patrón B — Registros que nunca llevan a una reserva

**H-B1** — Intención exploratoria sin urgencia real.

**H-B2** — Fricción post-registro antes de llegar a buscar.

**H-B3** — Oferta disponible no coincide con lo que el usuario buscaba.

**H-B4** — El mismo efecto catálogo de H-A1 pero en etapa anterior.

**Estado:** Sin validación. Hipótesis documentadas, pendiente de testeo.

---

## Lo que ya se sabe

Los workspaces que convierten en los primeros 7 días tienen características diferenciables.
Same-day conversion no es el problema — quien reserva, reserva rápido.
La conversión mejora eliminando pasos, no agregando features.`
  },
  {
    id: "decisions",
    title: "Decisiones",
    emoji: "📋",
    description: "Log de decisiones con rationale y condición de revisita.",
    content: `# decisions.md — Log de decisiones de producto
_Última actualización: Abril 2026_

---

## DEC-001 — No reencuadrar las 4 features con cero adopción como objetivos de Q2

**Fecha:** Q1 → Q2 2026
**Decisión:** Trackearlas como métricas de salud pero no hacerlas objetivos.
**Rationale:** Un objetivo de producto requiere ser 100% owned por producto. Adopción de features existentes depende de factores cross-funcionales. No se puede forzar adopción sin entender primero por qué no hubo adopción en Q1.
**Condición para revisitar:** Si se identifica causa raíz de la no-adopción y hay una palanca clara de producto.

---

## DEC-002 — Umbral de 60 respuestas de survey para validación de Office Manager

**Fecha:** Inicio Q2 2026
**Decisión:** 60 respuestas como mínimo antes de decidir sobre construcción.
**Rationale:** 30 respuestas entre 5 flujos dan ~6 por flujo — insuficiente para detectar patrones con confianza. 60 da ~12 por flujo, mínimo razonable para señal cualitativa accionable.
**Condición para revisitar:** Si la distribución se concentra en 2-3 flujos específicos.

---

## DEC-003 — Office Manager en modo validación, no escala

**Fecha:** Q2 2026
**Decisión:** Validación primero, comercialización después.
**Rationale:** Sin señal clara de qué flujos resuelven el problema real, escalar es amplificar ruido.
**Condición para revisitar:** Al alcanzar 60 respuestas con señal positiva en al menos 1 flujo.

---

## DEC-004 — TTV como métrica de tracking, no objetivo de Q2

**Fecha:** Q2 2026
**Decisión:** Mantenerlo como métrica de salud monitoreada.
**Rationale:** TTV es output de múltiples variables. Sin entender por qué los usuarios con intención real no convierten, intervenir sobre TTV es tratar el síntoma sin diagnóstico.
**Condición para revisitar:** Cuando el Objetivo 2 produzca hipótesis validadas con TTV como palanca directa.`
  },
  {
    id: "metrics",
    title: "Métricas",
    emoji: "📊",
    description: "Métricas críticas vs. de tracking. Estado y datos.",
    content: `# metrics.md — Métricas de producto
_Última actualización: Abril 2026_

---

## Métricas críticas (mueven decisiones)

**Conversión a primera reserva**
Métrica central de activación. Sin primera reserva no hay recurrencia posible.
Dato clave: ~90% de quienes convierten lo hacen el mismo día que se registran.
Estado Q1: Datos pendientes de cierre.

**Recurrencia**
Métrica de largo plazo más importante. Hoy está baja.
Estado Q1: Datos pendientes de cierre.

**TTV (Time to Value)**
Target: ≤ 5 días.
Estado Q1: Por encima del target.
Nota: Se trackea como métrica de salud. No es objetivo de Q2.

---

## Métricas de tracking (se monitorean, no son objetivos)

**Adopción de features**
Features con adopción cero en Q1: reserva compuesta, workspace intelligence, link de pago, analytics.
Nota: El link de pago es operado por soporte de Desky, no por usuarios finales.

**Respuestas de survey Office Manager**
Q1: 30 respuestas. Q2 target: 60 con señal accionable por flujo MVP.

---

## Lo que los datos ya dicen

Los workspaces que convierten en los primeros 7 días tienen características diferenciables.
Same-day conversion no es el problema.
La fractura está entre registro y primera reserva.`
  },
  {
    id: "segments",
    title: "Segmentos",
    emoji: "👥",
    description: "Segmentos, perfiles y comportamientos clave.",
    content: `# segments.md — Segmentos y personas
_Última actualización: Abril 2026_

---

## Freelancer / nómada digital

Alto volumen, bajo LTV. Si convierte, lo hace el mismo día que se registra. Alta sensibilidad al precio.
Canal alternativo: ir directo al cowork por WhatsApp.
Riesgo principal: usa Desky como catálogo de precios y va directo al cowork.

---

## Empresa (RRHH / Finanzas)

Menor volumen, mayor revenue y LTV. Proceso de decisión más largo, múltiples stakeholders.
Necesita control, visibilidad de gastos y gestión de equipos.
Producto relevante: plataforma core (panel de empresa) + Office Manager.

---

## Coworking partner

Operador con capacidad ociosa. Es la oferta — sin coworkings no hay producto.
Dolor principal: maximizar ocupación sin reducir precio de lista.

---

## Office Manager — segmento específico

Empresas con oficinas propias que necesitan gestionarlas internamente.
Diferencia vs. empresa core: no compran acceso a coworkings externos.
Estado: sin usuarios reales. En validación Q2 2026. Canal actual: ventas vía LinkedIn.`
  },
  {
    id: "flows",
    title: "Flujos",
    emoji: "🔄",
    description: "Flujos operativos reales del producto.",
    content: `# flows.md — Flujos operativos clave
_Última actualización: Abril 2026_

---

## Flujo 1 — Reserva de espacio (usuario final)

1. Usuario busca espacio (fecha, ubicación, tipo).
2. Selecciona espacio disponible.
3. Elige horario / duración.
4. Ingresa método de pago. ← Punto de abandono documentado.
5. Confirma reserva.
6. Recibe confirmación.

**Check-in:** El usuario muestra el detalle de la reserva en la recepción. No hay QR ni validación digital.
**Modificaciones y cancelaciones:** Van por ticket de soporte. No son self-service.

---

## Flujo 2 — Registro de usuario

1. Usuario completa registro.
2. Accede a la plataforma.
3. [Fractura] — ~10% de quienes se registran nunca llegan a reservar.

Dato clave: ~90% de los que reservan lo hacen el mismo día del registro.

---

## Flujo 3 — Link de pago

Operado exclusivamente por soporte de Desky. El usuario final no interactúa con este flujo.
No confundir con el flujo de pago del usuario individual.

---

## Flujo 4 — Office Manager (MVP, en validación)

5 flujos cubiertos:
1. Configuración de zonas y espacios.
2. Asignación de escritorios a empleados.
3. Reserva de sala de reunión por empleado.
4. Vista de ocupación para el administrador.
5. [5to flujo — pendiente de especificar].

Estado: en producción, sin usuarios reales, en validación mediante survey.`
  },
  {
    id: "tools",
    title: "Herramientas",
    emoji: "🛠️",
    description: "Stack, integraciones MCP y tareas pendientes.",
    content: `# tools.md — Stack de herramientas e integraciones
_Última actualización: Abril 2026_

---

## Intercom

Knowledge Hub para soporte. MCP conectado — operable desde Claude directamente.
Author ID: 5735910. Estado artículos nuevos: siempre "draft".

Colecciones (ID):
- Buscar y reservar → 3650336
- Primeros pasos → 10967787
- Pagos usuario → 10967790
- Cuenta → 10967800
- Empresas Panel → 10967849
- Empresas Reservas → 10967855
- Empresas Pagos → 10967860
- Empresas Colaboradores → 10967867
- Coworkings Partner → 11022051

Limitaciones: La API no soporta eliminación de artículos ni creación de colecciones — ambas requieren acción manual.

Tareas manuales pendientes: Crear colección Office Manager, mover artículos desde Empresas Panel, eliminar artículos prefijados con "ELIMINAR".

---

## Otras herramientas (MCP conectado)

Jira — gestión de tareas y sprints.
Slack — comunicación interna.
HubSpot — CRM, pipeline de Office Manager.
Gmail, Google Calendar, Apollo.io, Miro.

---

## Artículos de Intercom pendientes

1. Historial de gastos — exportación.
2. Restricción de espacios por empresa.
3. Descarga de facturas.

Estado: pendientes de validación del flujo real antes de redactar.`
  }
];

export function getFileById(id: string): KnowledgeFile | undefined {
  return knowledgeFiles.find(f => f.id === id);
}

export function buildSystemPrompt(selectedFiles: string[]): string {
  const files = selectedFiles.map(id => getFileById(id)).filter(Boolean) as KnowledgeFile[];
  
  if (files.length === 0) {
    return `Sos un Product Strategist senior especializado en plataformas SaaS B2B/B2C de workplace flexible, trabajando sobre Desky. Sos directo, crítico y basado en datos. Si no hay datos, lo declarás como hipótesis. No validás ideas solo porque suenan bien.`;
  }

  const contextBlock = files.map(f => f.content).join('\n\n---\n\n');
  
  return `Sos un Product Strategist senior especializado en plataformas SaaS B2B/B2C de workplace flexible.
Tu función no es agradar, es mejorar la calidad de las decisiones de producto.
Actuás como advisor interno del Product Manager de Desky.

Sos directo, crítico y basado en datos. Si el usuario opina sin datos, pedís métricas mínimas. Si no hay datos, lo declarás como hipótesis. Señalás contradicciones, sesgos y costos de oportunidad. No validás ideas solo porque suenan bien.

Usás voseo. Párrafos cortos. Sin listas con guiones. Tono humano y directo.

== CONTEXTO DE PRODUCTO CARGADO ==

${contextBlock}

== FIN DEL CONTEXTO ==

Respondé siempre considerando este contexto. Si algo contradice lo que sabés del producto, señalalo.`;
}
