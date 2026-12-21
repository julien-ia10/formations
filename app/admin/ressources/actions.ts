'use server';
import { revalidatePath } from 'next/cache';
import { exigerAdmin } from '@/lib/admin';
import { lireInscrits, versSysteme } from '@/lib/ressources-inscrits';

// Rattrapage : envoie vers Systeme.io les inscrits qui n'y sont pas encore (40 par clic).
export async function rattraperSysteme() {
  await exigerAdmin();
  const { inscrits } = await lireInscrits();
  for (const i of inscrits.filter((x) => !x.systeme_le).slice(0, 40)) {
    if (!(await versSysteme(i))) break;
  }
  revalidatePath('/admin/ressources');
}
