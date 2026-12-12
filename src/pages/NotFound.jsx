import PageHeader from '../components/PageHeader.jsx';
import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="404"
      title="This page could not be found."
      lead="The link may be out of date, or the page may have moved."
    >
      <div style={{ display: 'flex', gap: 'var(--s-3)', flexWrap: 'wrap', marginTop: 'var(--s-6)' }}>
        <Button to="/" arrow>
          Go to the homepage
        </Button>
        <Button to="/contact" variant="outline">
          Contact us
        </Button>
      </div>
    </PageHeader>
  );
}
