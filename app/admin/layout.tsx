import Link from 'next/link';
import { exigerAdmin } from '@/lib/admin';
import { Menu } from './menu';

export const metadata = { title: { default: 'Admin', template: '%s · Admin' }, robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await exigerAdmin();
  return (
    <div className="admin">
      <aside className="admin-cote">
        <Link href="/admin" className="marque">Julien <em>Massey</em></Link>
        <Menu />
        <div className="admin-moi">
          <span title={user.email ?? ''}>{user.email}</span>
          <form action="/deconnexion" method="post"><button>Se déconnecter</button></form>
        </div>
      </aside>
      <main className="admin-page">{children}</main>
    </div>
  );
}
