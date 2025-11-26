import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Loader2, CheckCircle, AlertCircle, Calendar, MapPin, Users, Instagram, Gift, Star, Snowflake, TreePine, Facebook, Youtube, Globe, Music } from 'lucide-react';
import { registerEventParticipant } from '@/services/api';

interface FormData {
  nombre: string;
  apellido: string;
  edad: string;
  correo_electronico: string;
}

interface FormErrors {
  nombre?: string;
  apellido?: string;
  edad?: string;
  correo_electronico?: string;
}

// Componente de carga con logo
const LoadingSpinner = () => (
  <div className="fixed inset-0 bg-gradient-to-br from-red-600 via-green-600 to-red-600 flex items-center justify-center z-50">
    <div className="text-center">
      <div className="relative">
        <img
          src="./images/6854bdc8329b8.png"
          alt="Logo Quito"
          className="h-32 w-auto mx-auto"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-16 w-16 text-white animate-spin" />
        </div>
      </div>
      <p className="text-white text-xl font-bold mt-4 animate-pulse">
        🎄 Cargando la magia navideña... 🎄
      </p>
    </div>
  </div>
);

// Componente de copo de nieve
const SnowflakeComponent = ({ delay = 0 }: { delay?: number }) => (
  <div
    className="snowflake animate-snowfall text-white/30 text-2xl"
    style={{
      left: `${Math.random() * 100}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${8 + Math.random() * 4}s`
    }}
  >
    ❄
  </div>
);

// Componente de estrella parpadeante
const TwinklingStar = ({ delay = 0 }: { delay?: number }) => (
  <Star
    className="absolute animate-twinkle text-yellow-300"
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${delay}s`
    }}
    size={16}
  />
);

// Componente del formulario de registro
const RegistrationForm = ({
  formData,
  errors,
  isLoading,
  submitStatus,
  submitMessage,
  handleInputChange,
  handleSubmit
}: {
  formData: FormData;
  errors: FormErrors;
  isLoading: boolean;
  submitStatus: 'idle' | 'success' | 'error';
  submitMessage: string;
  handleInputChange: (field: keyof FormData, value: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
}) => (
  <div className="space-y-6">
    {/* Mensajes de estado navideños */}
    {submitStatus === 'success' && (
      <Alert className="border-green-300 bg-green-50 shadow-christmas-green">
        <CheckCircle className="h-5 w-5 text-green-600" />
        <AlertDescription className="text-green-800 font-medium">
          🎉 {submitMessage} 🎉
        </AlertDescription>
      </Alert>
    )}

    {submitStatus === 'error' && (
      <Alert className="border-red-300 bg-red-50 shadow-christmas">
        <AlertCircle className="h-5 w-5 text-red-600" />
        <AlertDescription className="text-red-800 font-medium">
          ❌ {submitMessage}
        </AlertDescription>
      </Alert>
    )}

    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Nombre */}
      <div className="space-y-2">
        <Label htmlFor="nombre" className="text-sm font-semibold text-gray-800 flex items-center">
          🎅 Nombre *
        </Label>
        <Input
          id="nombre"
          type="text"
          value={formData.nombre}
          onChange={(e) => handleInputChange('nombre', e.target.value)}
          className={`transition-bounce border-2 ${errors.nombre ? 'border-red-400 focus:border-red-500' : 'border-green-300 focus:border-green-500'} rounded-xl`}
          placeholder="Tu nombre navideño..."
          disabled={isLoading}
        />
        {errors.nombre && (
          <p className="text-sm text-red-600 font-medium">❌ {errors.nombre}</p>
        )}
      </div>

      {/* Apellido */}
      <div className="space-y-2">
        <Label htmlFor="apellido" className="text-sm font-semibold text-gray-800 flex items-center">
          🎄 Apellido *
        </Label>
        <Input
          id="apellido"
          type="text"
          value={formData.apellido}
          onChange={(e) => handleInputChange('apellido', e.target.value)}
          className={`transition-bounce border-2 ${errors.apellido ? 'border-red-400 focus:border-red-500' : 'border-green-300 focus:border-green-500'} rounded-xl`}
          placeholder="Tu apellido navideño..."
          disabled={isLoading}
        />
        {errors.apellido && (
          <p className="text-sm text-red-600 font-medium">❌ {errors.apellido}</p>
        )}
      </div>

      {/* Edad */}
      <div className="space-y-2">
        <Label htmlFor="edad" className="text-sm font-semibold text-gray-800 flex items-center">
          🎁 Edad *
        </Label>
        <Input
          id="edad"
          type="number"
          min="1"
          max="119"
          value={formData.edad}
          onChange={(e) => handleInputChange('edad', e.target.value)}
          className={`transition-bounce border-2 ${errors.edad ? 'border-red-400 focus:border-red-500' : 'border-green-300 focus:border-green-500'} rounded-xl`}
          placeholder="¿Cuántos años tienes?"
          disabled={isLoading}
        />
        {errors.edad && (
          <p className="text-sm text-red-600 font-medium">❌ {errors.edad}</p>
        )}
      </div>

      {/* Correo Electrónico */}
      <div className="space-y-2">
        <Label htmlFor="correo_electronico" className="text-sm font-semibold text-gray-800 flex items-center">
          ✉️ Correo Electrónico *
        </Label>
        <Input
          id="correo_electronico"
          type="email"
          value={formData.correo_electronico}
          onChange={(e) => handleInputChange('correo_electronico', e.target.value)}
          className={`transition-bounce border-2 ${errors.correo_electronico ? 'border-red-400 focus:border-red-500' : 'border-green-300 focus:border-green-500'} rounded-xl`}
          placeholder="tu-email@navidad.com"
          disabled={isLoading}
        />
        {errors.correo_electronico && (
          <p className="text-sm text-red-600 font-medium">❌ {errors.correo_electronico}</p>
        )}
      </div>

      {/* Botón de envío navideño */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full gradient-christmas-button hover:shadow-christmas-glow text-white font-bold py-3 px-6 rounded-xl transition-bounce text-lg shadow-christmas border-2 border-red-400"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            🎅 Procesando tu registro navideño...
          </>
        ) : (
          <>
            🎄 ¡Confirmar Registro Navideño! 🎁
          </>
        )}
      </Button>
    </form>

    {/* Información de soporte navideña */}
    <div className="text-center pt-4 border-t-2 border-green-200">
      <div className="bg-yellow-50 rounded-xl p-3 border-2 border-yellow-300">
        <p className="text-sm text-gray-700 mb-2 font-medium">
          🤔 ¿Tienes problemas con el registro navideño?
        </p>
        <p className="text-sm">
          📧 Contáctanos en:{' '}
          <a
            href="mailto:soporte@quito-turismo.gob.ec"
            className="text-red-600 hover:text-red-800 font-bold transition-smooth underline"
          >
            soporte@quito-turismo.gob.ec
          </a>
        </p>
      </div>
    </div>
  </div>
);

export default function ChristmasEventRegistration() {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellido: '',
    edad: '',
    correo_electronico: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  // Generar copos de nieve
  const [snowflakes, setSnowflakes] = useState<number[]>([]);
  const [stars, setStars] = useState<number[]>([]);

  useEffect(() => {
    setSnowflakes(Array.from({ length: 15 }, (_, i) => i));
    setStars(Array.from({ length: 8 }, (_, i) => i));

    // Simular carga de página
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio';
    } else if (formData.nombre.trim().length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.apellido.trim()) {
      newErrors.apellido = 'El apellido es obligatorio';
    } else if (formData.apellido.trim().length < 2) {
      newErrors.apellido = 'El apellido debe tener al menos 2 caracteres';
    }

    if (!formData.edad.trim()) {
      newErrors.edad = 'La edad es obligatoria';
    } else {
      const edad = parseInt(formData.edad);
      if (isNaN(edad) || edad <= 0 || edad >= 120) {
        newErrors.edad = 'La edad debe ser un número entre 1 y 119 años';
      }
    }

    if (!formData.correo_electronico.trim()) {
      newErrors.correo_electronico = 'El correo electrónico es obligatorio';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.correo_electronico)) {
        newErrors.correo_electronico = 'Por favor ingrese un correo electrónico válido';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setSubmitStatus('idle');
    setSubmitMessage('');

    try {
      const response = await registerEventParticipant({
        nombre: formData.nombre.trim(),
        apellido: formData.apellido.trim(),
        edad: parseInt(formData.edad),
        correo_electronico: formData.correo_electronico.toLowerCase().trim()
      });

      console.log('Respuesta del servidor:', response);

      if (!response.success) {
        setSubmitStatus('error');
        setSubmitMessage(response.details || response.error || 'Error en el registro');
      } else {
        setSubmitStatus('success');

        let message = response.message || '¡Registro exitoso!';
        if (response.data?.email_sent === false && response.data?.email_error) {
          message += ` Nota: ${response.data.email_error}`;
        }
        setSubmitMessage(message);

        setFormData({
          nombre: '',
          apellido: '',
          edad: '',
          correo_electronico: ''
        });

        // Cerrar modal después de registro exitoso
        setTimeout(() => {
          setIsModalOpen(false);
        }, 3000);
      }
    } catch (error: any) {
      console.error('Error durante el registro:', error);
      setSubmitStatus('error');
      setSubmitMessage(
        error.message ||
        'Hubo un problema al procesar tu registro. Por favor intenta nuevamente o contacta a soporte@quito-turismo.gob.ec'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Mostrar spinner de carga
  if (isPageLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Fondo navideño con gradiente */}
      <div className="absolute inset-0 gradient-christmas-hero"></div>

      {/* Copos de nieve animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {snowflakes.map((_, index) => (
          <SnowflakeComponent key={index} delay={index * 0.5} />
        ))}
      </div>

      {/* Estrellas parpadeantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((_, index) => (
          <TwinklingStar key={index} delay={index * 0.3} />
        ))}
      </div>

      {/* Header con Logo */}
      {/* <div className="relative z-20 bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-center items-center">
            <img 
              src="./images/6854bdc8329b8.png" 
              alt="Logo Quito Turismo" 
              className="h-16 md:h-20 lg:h-24 w-auto animate-glow-pulse drop-shadow-2xl"
            />
          </div>
        </div>
      </div> */}

      {/* Hero Section Navideño */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-12 lg:py-20">

          <div className="text-center max-w-4xl mx-auto">

            {/* Decoraciones navideñas */}
            <div className="flex justify-center items-center mb-8">
              <TreePine className="text-green-600 animate-jingle mr-4" size={48} />
              <Gift className="text-red-600 animate-float-christmas mx-2" size={40} />
              <Snowflake className="text-blue-200 animate-twinkle mx-2" size={36} />
              <Gift className="text-yellow-500 animate-float-christmas mx-2" size={40} />
              <TreePine className="text-green-600 animate-jingle ml-4" size={48} />
            </div>
            <div className="flex justify-center items-center animate-float-christmas">
              <img
                src="./images/6854bdc8329b8.png"
                alt="Logo Quito Turismo"
                className="h-36 w-auto"
              />
            </div>
            <h1 className="font-christmas text-5xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl animate-glow-pulse">
              🎅 Santa en el Bicentenario 🎄
            </h1>

            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/30">
              <p className="text-xl lg:text-2xl text-white font-semibold mb-4">
                ✨ ¡Vive la magia navideña en el corazón de Quito! ✨
              </p>
              <p className="text-lg text-white/90">
                🎁 Un evento único lleno de alegría, tradición y espíritu navideño 🎁
              </p>
            </div>

            {/* Detalles del evento con tema navideño */}
            <div className="grid md:grid-cols-3 gap-6 mt-12 mb-12">
              <div className="bg-red-600/90 backdrop-blur-sm rounded-xl p-6 shadow-christmas border border-red-400/30 transform hover:scale-105 transition-bounce">
                <Calendar className="h-8 w-8 text-white mx-auto mb-3" />
                <div className="text-white">
                  <p className="font-bold text-lg">🗓️ Fechas Mágicas</p>
                  <p className="text-red-100">19, 20 y 21 Diciembre</p>
                  <p className="text-sm text-red-200 mt-1">¡Tres días de pura magia!</p>
                </div>
              </div>

              <div className="bg-green-600/90 backdrop-blur-sm rounded-xl p-6 shadow-christmas-green border border-green-400/30 transform hover:scale-105 transition-bounce">
                <MapPin className="h-8 w-8 text-white mx-auto mb-3" />
                <div className="text-white">
                  <p className="font-bold text-lg">📍 Lugar Histórico</p>
                  <p className="text-green-100">Centro Histórico de Quito</p>
                  <p className="text-sm text-green-200 mt-1">¡Patrimonio de la Humanidad!</p>
                </div>
              </div>

              <div className="bg-yellow-600/90 backdrop-blur-sm rounded-xl p-6 shadow-christmas-glow border border-yellow-400/30 transform hover:scale-105 transition-bounce">
                <Users className="h-8 w-8 text-white mx-auto mb-3" />
                <div className="text-white">
                  <p className="font-bold text-lg">👥 Capacidad</p>
                  <p className="text-yellow-100">1,500 personas por día</p>
                  <p className="text-sm text-yellow-200 mt-1">¡Asegura tu lugar!</p>
                </div>
              </div>
            </div>

            {/* Botón de Registro Modal */}
            <div className="mb-12">
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="gradient-christmas-button hover:shadow-christmas-glow text-white font-bold py-4 px-8 rounded-xl transition-bounce text-xl shadow-christmas border-2 border-red-400 animate-glow-pulse"
                    size="lg"
                  >
                    🎄 ¡REGISTRARTE AQUÍ! 🎅
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto christmas-border bg-white">
                  <DialogHeader>
                    <div className="flex justify-center mb-4">
                      <Gift className="text-red-600 animate-jingle mr-2" size={32} />
                      <TreePine className="text-green-600 animate-float-christmas mx-1" size={36} />
                      <Gift className="text-yellow-600 animate-jingle ml-2" size={32} />
                    </div>
                    <DialogTitle className="font-christmas text-3xl font-bold christmas-text-gradient text-center">
                      🎄 Registro Navideño 🎄
                    </DialogTitle>
                    <DialogDescription className="text-center text-gray-700">
                      🎅 Completa el formulario para asegurar tu lugar en esta celebración única 🎅
                    </DialogDescription>
                  </DialogHeader>
                  <RegistrationForm
                    formData={formData}
                    errors={errors}
                    isLoading={isLoading}
                    submitStatus={submitStatus}
                    submitMessage={submitMessage}
                    handleInputChange={handleInputChange}
                    handleSubmit={handleSubmit}
                  />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de redes sociales navideña */}
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="gradient-christmas-primary text-white border-0 shadow-festive overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 p-1">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <CardContent className="py-8">
                  <h3 className="font text-4xl font-bold mb-8 text-center">
                    🌟 ¡Síguenos en Nuestras Redes! 🌟
                  </h3>
                  <p className="mb-8 opacity-90 text-lg text-center">
                    📱 Mantente conectado con todos nuestros eventos turísticos 📱
                  </p>

                  {/* Grid de redes sociales */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {/* Instagram */}
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700 font-bold transition-bounce p-4 rounded-xl shadow-lg"
                    >
                      <a
                        href="https://instagram.com/quitoturismoec"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Instagram size={24} />
                        <span className="text-sm">Instagram</span>
                      </a>
                    </Button>

                    {/* Facebook */}
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 font-bold transition-bounce p-4 rounded-xl shadow-lg"
                    >
                      <a
                        href="https://facebook.com/quitoturismo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Facebook size={24} />
                        <span className="text-sm">Facebook</span>
                      </a>
                    </Button>

                    {/* TikTok */}
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-gradient-to-r from-black to-gray-800 text-white hover:from-gray-800 hover:to-black font-bold transition-bounce p-4 rounded-xl shadow-lg"
                    >
                      <a
                        href="https://tiktok.com/@quitoturismo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Music size={24} />
                        <span className="text-sm">TikTok</span>
                      </a>
                    </Button>

                    {/* YouTube */}
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 font-bold transition-bounce p-4 rounded-xl shadow-lg"
                    >
                      <a
                        href="https://youtube.com/@quitoturismo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Youtube size={24} />
                        <span className="text-sm">YouTube</span>
                      </a>
                    </Button>

                    {/* Sitio Web */}
                    <Button
                      asChild
                      variant="secondary"
                      className="bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 font-bold transition-bounce p-4 rounded-xl shadow-lg"
                    >
                      <a
                        href="https://visitquito.ec"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Globe size={24} />
                        <span className="text-sm">Visit Quito</span>
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}