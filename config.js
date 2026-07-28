/* ==========================================================================
   Academia Olympia — Configuración centralizada
   ========================================================================== */

const SITE = {
  name: 'Academia Olympia',
  tagline: 'Clases Virtuales y Presenciales',
  whatsapp: {
    number: '59157947106',
    message: 'Hola, estoy interesado en las clases. Quisiera coordinar una clase.',
    group: 'https://chat.whatsapp.com/KQCkklL28esElEwkFtu01n?s=cl&p=a&ilr=4',
  },
  contact: {
    address: 'Av. Republica, Sucre, Bolivia',
    email: 'academiaolympia2026@gmail.com',
    phones: ['+591 73427137', '+591 74449623', '+591 69676068'],
    schedule: 'Lunes a Sábado: 8:00 AM - 8:00 PM',
  },
  social: {
    tiktok: 'https://www.tiktok.com/@eduplus',
    youtube: 'https://www.youtube.com/@eduplus',
    facebook: 'https://www.facebook.com/share/1BcExM3T7g/',
    instagram: 'https://www.instagram.com/eduplus',
  },
};

function getWhatsAppUrl(message = SITE.whatsapp.message) {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/* Paquetes extraídos de los PDF oficiales */
const PACKAGE_CATALOG = {
  primaria: {
    label: 'Primaria',
    presencial: {
      modality: 'Presencial',
      pdf: 'assets/pdfs/PAQUETE Presencial Primaria.pdf',
      hourlyRate: 20,
      plans: [
        {
          name: 'Paquete por Hora',
          description: '60 min cada Clase',
          hours: 1,
          rows: [
            { students: '1', price: 20 },
            { students: '2', price: 18 },
            { students: '3', price: 17 },
            { students: '5 o más', price: 16 },
          ],
        },
        {
          name: 'Paquete por Semana',
          description: '1 Clase de 2 hrs. a la Semana',
          hours: 2,
          rows: [
            { students: '1', price: 35 },
            { students: '2', price: 32 },
            { students: '3', price: 30 },
            { students: '5 o más', price: 28 },
          ],
        },
        {
          name: 'Paquete por Mes (8 hrs)',
          description: '1 Clase de 2 hrs. por semana',
          hours: 8,
          rows: [
            { students: '1', price: 130 },
            { students: '2', price: 120 },
            { students: '3', price: 110 },
            { students: '5 o más', price: 100 },
          ],
        },
        {
          name: 'Paquete por Mes (16 hrs)',
          description: '2 Clases de 2 hrs. por semana',
          hours: 16,
          rows: [
            { students: '1', price: 240 },
            { students: '2', price: 220 },
            { students: '3', price: 210 },
            { students: '5 o más', price: 200 },
          ],
        },
      ],
    },
    virtual: {
      modality: 'Virtual',
      pdf: 'assets/pdfs/PAQUETE Virtual Primaria.pdf',
      hourlyRate: 15,
      plans: [
        {
          name: 'Paquete por Hora',
          description: '60 min cada Clase',
          hours: 1,
          rows: [
            { students: '1', price: 15 },
            { students: '2', price: 14 },
            { students: '3', price: 13 },
            { students: '5 o más', price: 12 },
          ],
        },
        {
          name: 'Paquete por Semana',
          description: '1 Clase de 2 hrs. a la Semana',
          hours: 2,
          rows: [
            { students: '1', price: 25 },
            { students: '2', price: 22 },
            { students: '3', price: 23 },
            { students: '5 o más', price: 20 },
          ],
        },
        {
          name: 'Paquete por Mes (8 hrs)',
          description: '1 Clase de 2 hrs. por semana',
          hours: 8,
          rows: [
            { students: '1', price: 95 },
            { students: '2', price: 85 },
            { students: '3', price: 80 },
            { students: '5 o más', price: 75 },
          ],
        },
        {
          name: 'Paquete por Mes (16 hrs)',
          description: '2 Clases de 2 hrs. por semana',
          hours: 16,
          rows: [
            { students: '1', price: 180 },
            { students: '2', price: 165 },
            { students: '3', price: 155 },
            { students: '5 o más', price: 145 },
          ],
        },
      ],
    },
  },
  secundaria: {
    label: 'Secundaria / Universitario',
    presencial: {
      modality: 'Presencial',
      pdf: 'assets/pdfs/PAQUETE Presencial Colegios Universidad.pdf',
      hourlyRate: 30,
      plans: [
        {
          name: 'Paquete por Hora',
          description: '60 min cada Clase',
          hours: 1,
          rows: [
            { students: '1', price: 30 },
            { students: '2', price: 27 },
            { students: '3', price: 25 },
            { students: '5 o más', price: 20 },
          ],
        },
        {
          name: 'Paquete por Semana',
          description: '1 Clase de 2 hrs. a la Semana',
          hours: 2,
          rows: [
            { students: '1', price: 50 },
            { students: '2', price: 45 },
            { students: '3', price: 42 },
            { students: '5 o más', price: 40 },
          ],
        },
        {
          name: 'Paquete por Mes (8 hrs)',
          description: '1 Clase de 2 hrs. por semana',
          hours: 8,
          rows: [
            { students: '1', price: 190 },
            { students: '2', price: 175 },
            { students: '3', price: 165 },
            { students: '5 o más', price: 155 },
          ],
        },
        {
          name: 'Paquete por Mes (16 hrs)',
          description: '2 Clases de 2 hrs. por semana',
          hours: 16,
          rows: [
            { students: '1', price: 360 },
            { students: '2', price: 325 },
            { students: '3', price: 310 },
            { students: '5 o más', price: 290 },
          ],
        },
      ],
    },
    virtual: {
      modality: 'Virtual',
      pdf: 'assets/pdfs/PAQUETE virtual Colegios Universidad.pdf',
      hourlyRate: 20,
      plans: [
        {
          name: 'Paquete por Hora',
          description: '60 min cada Clase',
          hours: 1,
          rows: [
            { students: '1', price: 20 },
            { students: '2', price: 18 },
            { students: '3', price: 17 },
            { students: '5 o más', price: 16 },
          ],
        },
        {
          name: 'Paquete por Semana',
          description: '1 Clase de 2 hrs. a la Semana',
          hours: 2,
          rows: [
            { students: '1', price: 35 },
            { students: '2', price: 32 },
            { students: '3', price: 30 },
            { students: '5 o más', price: 28 },
          ],
        },
        {
          name: 'Paquete por Mes (8 hrs)',
          description: '1 Clase de 2 hrs. por semana',
          hours: 8,
          rows: [
            { students: '1', price: 130 },
            { students: '2', price: 120 },
            { students: '3', price: 110 },
            { students: '5 o más', price: 105 },
          ],
        },
        {
          name: 'Paquete por Mes (16 hrs)',
          description: '2 Clases de 2 hrs. por semana',
          hours: 16,
          rows: [
            { students: '1', price: 240 },
            { students: '2', price: 215 },
            { students: '3', price: 205 },
            { students: '5 o más', price: 190 },
          ],
        },
      ],
    },
  },
};

const HOURLY_RATES = [
  { level: 'Primario', presencial: 20, virtual: 15 },
  { level: 'Secundario', presencial: 30, virtual: 20 },
  { level: 'Universitario', presencial: 30, virtual: 20 },
];
