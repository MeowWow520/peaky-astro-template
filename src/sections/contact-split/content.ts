/**
 * Types and sample content for the contact-split section. Pass your own copy
 * as props from the page; these defaults only make <ContactSplit /> render a
 * complete section on its own.
 */

/** One line of the contact details list: a bold label and a linked value. */
export interface ContactInfo {
  label: string;
  value: string;
  /** Link for the value (mailto:, tel: or a page); omit for plain text. */
  href?: string;
}

/** One form field. `half` puts it in a half-width column from 768px. */
export interface FormField {
  name: string;
  label: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel' | 'textarea';
  required?: boolean;
  half?: boolean;
}

/** The form card: fields, submit label and the note shown after a valid submit. */
export interface ContactForm {
  fields: FormField[];
  submit: string;
  /** Shown after a valid submit; the demo form sends nothing. */
  success: string;
}

/** Heading on the left, one string per line. */
export const defaultTitle: string[] = ['Get in Touch with', 'Our Team'];

export const defaultIntro =
  'Have a question about plans, need help getting set up, or want to see how we can help your business? Send us a note and we will reply soon.';

export const defaultInfoTitle = 'Contact Details:';

export const defaultInfo: ContactInfo[] = [
  { label: 'Email:', value: 'hello@example.com', href: 'mailto:hello@example.com' },
  { label: 'Phone:', value: '(555) 010-2040', href: 'tel:5550102040' },
];

export const defaultForm: ContactForm = {
  fields: [
    { name: 'firstName', label: 'First Name *', placeholder: 'Your first name', type: 'text', required: true, half: true },
    { name: 'lastName', label: 'Last Name *', placeholder: 'Your last name', type: 'text', required: true, half: true },
    { name: 'email', label: 'Email*', placeholder: 'you@example.com', type: 'email', required: true },
    { name: 'subject', label: 'Subject*', placeholder: 'What is it about?', type: 'text', required: true },
    { name: 'message', label: 'Your Message', placeholder: 'Write your message here', type: 'textarea' },
  ],
  submit: 'Send Message',
  success: 'Thanks! This demo form does not send anything yet. Connect it to your form service.',
};

/** An alternative feedback card displayed instead of the contact form. */
export interface ContactFeedback {
  title: string;
  text: string;
  links: {
    label: string;
    href: string;
  }[];
}