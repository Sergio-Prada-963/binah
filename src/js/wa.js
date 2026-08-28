import { CONTACT } from './config.js';

export const waLink = (message) => `https://wa.me/${CONTACT.digits}?text=${encodeURIComponent(message)}`;

export const mailLink = () => `mailto:${CONTACT.email}`;
