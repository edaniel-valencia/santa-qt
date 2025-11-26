// API REST Configuration and Service
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

interface RegisterEventParams {
  nombre: string;
  apellido: string;
  edad: number;
  correo_electronico: string;
}

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string;
  message?: string;
}

/**
 * Registra un participante en el evento de Navidad
 */
export async function registerEventParticipant(params: RegisterEventParams): Promise<ApiResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    // Intentar parsear la respuesta como JSON
    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Error en el registro',
        details: data.details || `Error HTTP: ${response.status}`,
      };
    }

    return {
      success: true,
      data: data,
      message: data.message || '¡Registro exitoso!',
    };
  } catch (error: any) {
    console.error('Error en la petición API:', error);
    return {
      success: false,
      error: 'Error de conexión',
      details: error.message || 'No se pudo conectar con el servidor',
    };
  }
}

/**
 * Función helper para configurar la URL base del API
 */
export function setApiBaseUrl(url: string): void {
  (window as any).__API_BASE_URL__ = url;
}

/**
 * Función helper para obtener la URL base del API
 */
export function getApiBaseUrl(): string {
  return (window as any).__API_BASE_URL__ || API_BASE_URL;
}
