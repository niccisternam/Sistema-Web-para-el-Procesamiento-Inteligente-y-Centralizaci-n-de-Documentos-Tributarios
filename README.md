# Sistema Web para el Procesamiento Inteligente y Centralización de Documentos Tributarios

> Proyecto de Portafolio de Título (APT) – Duoc UC · Sede Puente Alto · Sección 708V  
> **Estado:** Fase 3 – Cierre y Entrega Final (Diciembre 2026)

---

## 📌 Descripción del Proyecto
Plataforma web orientada a emprendimientos y microempresas chilenas para centralizar, digitalizar y automatizar el procesamiento de documentos tributarios de compra y venta (facturas y boletas en formato PDF con capa de texto) mediante Inteligencia Artificial multimodal (Google Gemini). Incluye control de acceso con doble factor (2FA), organización documental por *notebooks*, validación humana asistida en pantalla dividida (*Human-in-the-loop*), un panel de métricas en pesos chilenos (CLP) calculadas sobre registros confirmados y un chat financiero de solo lectura en lenguaje natural.

---

## 👥 Equipo de Trabajo – Grupo 5
- **Nicolás Cisterna Mena** – Jefe de Proyecto / Desarrollador Full-Stack  
- **Marcelo Vásquez** – Desarrollador Full-Stack  
- **Martín Godoy** – Desarrollador Full-Stack  
- **Fabián Saldaño** – Docente Patrocinador / Duoc UC  

---

## 📂 Documentación – Entrega 1 (Fase 1)
### 📁 Evidencia Proyecto
- Acta de Constitución del Proyecto
- Planilla de Requerimientos (158 requisitos: 127 funcionales y 31 no funcionales)
- Carta Gantt / Roadmap
- Informe ERS (IEEE 830)
- Documento de Casos de Uso Extendido
- Mockups del sistema completo
- Matriz EDT y Matriz RACI
- Presentación del Proyecto
- Minuta de reuniones semanales

### 📁 Evidencias Individuales
- Contiene los archivos solicitados en Fase 1 separados por carpetas con el nombre de cada integrante.

### 📁 Evidencias Grupales
- `1.4_APT122_FormativaFase1.docx`
- `1.5_GuiaEstudiante_Fase 1_Definicion Proyecto APT.docx`

---

## 📂 Documentación – Entrega 2 (Fase 2)
### 📁 Evidencia Proyecto
- DAS (Documento de Arquitectura del Sistema)
- Diccionario de Datos y Modelos de Datos (E-R y Relacional)
- Documento Proceso de Negocio
- Modelos TO-BE (Carga de documentos, Chatbot IA, Dashboard)
- Minuta de reunión Portafolio

### 📁 Evidencias Individuales
- `2.1_APT122_DiarioReflexionFase2.docx` y `2.2_APT122_AutoevaluacionAvance Fase2.docx` separados por carpetas con el nombre de cada integrante.

### 📁 Evidencias Grupales
- `2.3_APT122_FormativaAvance Fase2.docx`
- `2.4_GuiaEstudiante_Fase 2_DesarrolloProyecto APT.docx`
- `2.6_GuiaEstudiante_Fase 2_Informe Final Proyecto APT.docx`

---

## 📂 Documentación – Entrega 3 (Fase 3 – Cierre)
### 📁 Evidencia Proyecto
- `Informe Cierre del Proyecto.docx`
- `Manual de usuario.docx`
- `Matriz Control de Cambio.xlsx`
- `Minuta de reunión Portafolio.docx` 
- `Plan de Pruebas.docx`
- `Verificación de Alcances.docx`

### 📁 Evidencias Individuales
- `Cisterna_Nicolas_3.1_APT122_DiarioReflexionFase3.docx`
- `Godoy_Martin_3.1_APT122_DiarioReflexionFase3.docx`
- `Vasquez_Marcelo_3.1_APT122_DiarioReflexionFase3.docx`

### 📁 Evidencias Grupales
- `Presentación final del Proyecto.pptx` 

---

## 🛠️ Stack Tecnológico Implementado
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express 5, TypeScript, Prisma ORM – API REST con autenticación JWT y 2FA
- **Base de Datos:** PostgreSQL en Supabase Cloud 
- **IA y Servicios:** Google Gemini API (extracción JSON estructurada y chat financiero) + Nodemailer (SMTP)
- **Despliegue e Infraestructura:** Arquitectura híbrida mediante Docker Compose (entorno local de demostración) y Supabase Cloud
