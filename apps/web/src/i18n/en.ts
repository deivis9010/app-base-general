import { coreEn } from '../core/i18n/locales/en';
import type { CoreMessages } from '../core/i18n/locales/es';
import { mergeMessages } from '../core/i18n/merge-messages';
import type { Messages } from './es';

/** The app's own groups, without the core ones. */
type AppMessages = Omit<Messages, keyof CoreMessages>;

/** English texts of the app. Typed against the Spanish shape: a missing or extra key fails typecheck. */
export const en: Messages = mergeMessages<CoreMessages, AppMessages>(coreEn, {
  app: {
    name: 'My App',
    tagline: 'Your project, ready to grow',
  },
  nav: {
    home: 'Home',
    admin: 'Administration',
    publicSite: 'Public site',
    account: 'My account',
  },
  home: {
    title: 'Home',
    description: 'This is the home page. The public content of your project will show up here.',
  },
  admin: {
    title: 'Administration',
    description: 'Here you will manage the data of your project. Coming soon.',
    notFound: {
      home: 'Go to administration',
    },
  },
  roles: {
    admin: 'Administrator',
    member: 'Member',
  },
});
