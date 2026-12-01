export const layers = [
  { id: 'about', label: 'About', short: 'about', hint: 'who I am', eyebrow: 'About' },
  { id: 'skills', label: 'Skills', short: 'skills', hint: 'tools I use', eyebrow: 'Skills' },
  { id: 'systems', label: 'Work', short: 'work', hint: 'selected projects', eyebrow: 'Work' },
  { id: 'experience', label: 'Experience', short: 'experience', hint: 'roles, newest first', eyebrow: 'Experience' },
  { id: 'credentials', label: 'Credentials', short: 'credentials', hint: 'certs and school', eyebrow: 'Credentials' },
  { id: 'writing', label: 'Writing', short: 'writing', hint: 'notes on Medium', eyebrow: 'Writing' },
  { id: 'contact', label: 'Contact', short: 'contact', hint: 'say hello', eyebrow: 'Contact' }
];

export function layer(id) {
  return layers.find((item) => item.id === id);
}
