export default {
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nombre del producto',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 4,
    },
    {
      name: 'stock',
      title: 'Stock disponible',
      type: 'number',
      initialValue: 0,
      validation: Rule => Rule.required().min(0),
    },
    {
      name: 'priceDozen',
      title: 'Precio por docena (ARS)',
      type: 'number',
      validation: Rule => Rule.required().min(0),
    },
    {
      name: 'priceHalfDozen',
      title: 'Precio por media docena (ARS)',
      type: 'number',
      validation: Rule => Rule.required().min(0),
    },
    {
      name: 'colors',
      title: 'Colores disponibles',
      description: 'Ingresá colores en formato HEX (ej: #FF5733) o nombre CSS (ej: red)',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'images',
      title: 'Imágenes (máx. 5)',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Texto alternativo',
              type: 'string',
            },
          ],
        },
      ],
      validation: Rule => Rule.max(5),
    },
    {
      name: 'byOrder',
      title: 'Disponible por pedido anticipado',
      description: 'Si está activado y no hay stock, mostrará botón para consultar por WhatsApp',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'whatsappMessage',
      title: 'Mensaje personalizado de pedido anticipado',
      description: 'Si está vacío, se usará un mensaje genérico',
      type: 'text',
      rows: 3,
      hidden: ({ document }) => !document?.byOrder,
    },
  ],
  preview: {
    select: {
      title: 'name',
      media: 'images.0',
      stock: 'stock',
    },
    prepare({ title, media, stock }) {
      return {
        title,
        media,
        subtitle: `Stock: ${stock ?? 0}`,
      };
    },
  },
};
