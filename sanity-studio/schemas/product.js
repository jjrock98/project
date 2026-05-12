// sanity-studio/schemas/product.js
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
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    },
    {
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 4,
    },
    {
      name: 'stock',
      title: 'Stock disponible (Cantidad)',
      description: 'Ingresa la cantidad de unidades en stock. Si es 0, aparecerá como Sin Stock.',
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
      description: 'Ingresá colores en formato HEX (ej: #FF5733) o nombre CSS (ej: red, black)',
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
      type: 'text',
      rows: 3,
      hidden: ({ document }) => !document?.byOrder,
    },
  ],
};