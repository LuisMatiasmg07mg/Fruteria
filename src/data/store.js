// Número de WhatsApp de la tienda (formato internacional, sin +)
export const WHATSAPP_NUMBER = '56912345678';

const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
export const formatPrice = (value) => clp.format(value);
