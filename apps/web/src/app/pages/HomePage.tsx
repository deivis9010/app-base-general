import Container from 'react-bootstrap/Container';

import { useTranslation } from '../../core/i18n/use-translation';
import { useDocumentTitle } from '../../core/routing/use-document-title';

/**
 * Provisional home page: brand and a short description. Replace it with the project's own home
 * (usually a page under `features/`) when the domain starts.
 */
export function HomePage() {
  const { t } = useTranslation();
  useDocumentTitle(t('home.title'), t('app.name'));

  return (
    <Container>
      <h1>{t('app.name')}</h1>
      <p className="lead">{t('app.tagline')}</p>
      <p>{t('home.description')}</p>
    </Container>
  );
}
