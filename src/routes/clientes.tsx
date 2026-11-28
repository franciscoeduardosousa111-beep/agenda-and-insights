import { createFileRoute } from '@tanstack/react-router';
import { Placeholder } from '@/components/Placeholder';
export const Route = createFileRoute('/clientes')({ head: () => ({ meta: [{ title: 'Relacionamento | Nexo Business' }, { name: 'description', content: 'Relacionamento e histórico dos seus contatos.' }, { property: 'og:title', content: 'Relacionamento | Nexo Business' }, { property: 'og:description', content: 'Relacionamento e histórico dos seus contatos.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Placeholder title="clientes" />; }
