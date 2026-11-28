import { createFileRoute } from '@tanstack/react-router';
import { Placeholder } from '@/components/Placeholder';
export const Route = createFileRoute('/vendas')({ head: () => ({ meta: [{ title: 'Vendas | Nexo Business' }, { name: 'description', content: 'Acompanhe suas oportunidades comerciais.' }, { property: 'og:title', content: 'Vendas | Nexo Business' }, { property: 'og:description', content: 'Acompanhe suas oportunidades comerciais.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Placeholder title="Vendas" />; }
