import { coreEs } from '../core/i18n/locales/es';
import { mergeMessages } from '../core/i18n/merge-messages';

/**
 * Spanish texts of the app: the generic core texts plus the app's own groups.
 * An app group must not reuse a core group name; `mergeMessages` makes that fail typecheck.
 * This object defines the shape every locale must have.
 */
export const es = mergeMessages(coreEs, {
  app: {
    // The brand is not translated.
    name: 'My App',
    tagline: 'Tu proyecto, listo para crecer',
  },
  nav: {
    home: 'Inicio',
    admin: 'Administración',
    publicSite: 'Sitio público',
    account: 'Mi cuenta',
  },
  home: {
    title: 'Inicio',
    description: 'Esta es la página de inicio. Aquí aparecerá el contenido público de tu proyecto.',
  },
  admin: {
    title: 'Administración',
    description: 'Aquí administrarás los datos de tu proyecto. Disponible pronto.',
    notFound: {
      home: 'Ir a administración',
    },
  },
  // Names of the organization roles (`ORGANIZATION_ROLES`), shown by "my account" through `app/role-labels.ts`.
  roles: {
    admin: 'Administrador',
    member: 'Miembro',
  },
});

export type Messages = typeof es;
