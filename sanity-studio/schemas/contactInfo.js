export default {
  name: 'contactInfo',
  title: 'Información de Contacto',
  type: 'document',
  fields: [
    {
      name: 'address',
      title: 'Dirección del local',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'whatsappNumber',
      title: 'Número de WhatsApp',
      description: 'Solo números, sin + ni espacios (ej: 5491112345678)',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'description',
      title: 'Descripción / Horarios',
      type: 'text',
      rows: 4,
    },
    {
      name: 'mapsEmbedUrl',
      title: 'URL del iframe de Google Maps',
      description: 'La URL del src del iframe que proporciona Google Maps (Compartir > Insertar mapa)',
      type: 'url',
    },
  ],
  preview: {
    select: { title: 'address' },
    prepare({ title }) {
      return { title: title || 'Información de contacto' };
    },
  },
};
