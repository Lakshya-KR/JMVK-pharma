'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { checkPassword, endSession, hashPassword, requireAdmin } from '@/lib/auth';

const ENQUIRY_STATUS = ['new', 'read', 'replied', 'archived'];
const REVIEW_STATUS = ['pending', 'approved', 'rejected'];

export async function setEnquiryStatus(id, status) {
  await requireAdmin();
  if (!ENQUIRY_STATUS.includes(status)) return;
  const sql = await db();
  await sql`update enquiries set status = ${status} where id = ${Number(id)}`;
  revalidatePath('/admin', 'layout');
}

export async function deleteEnquiry(id) {
  await requireAdmin();
  const sql = await db();
  await sql`delete from enquiries where id = ${Number(id)}`;
  revalidatePath('/admin', 'layout');
}

export async function moderateReview(id, status) {
  await requireAdmin();
  if (!REVIEW_STATUS.includes(status)) return;
  const sql = await db();
  const [row] = await sql`
    update reviews set status = ${status}, moderated_at = now()
    where id = ${Number(id)} returning product_slug`;
  revalidatePath('/admin', 'layout');
  if (row) revalidatePath(`/products/${row.product_slug}`);
}

export async function deleteReview(id) {
  await requireAdmin();
  const sql = await db();
  const [row] = await sql`delete from reviews where id = ${Number(id)} returning product_slug`;
  revalidatePath('/admin', 'layout');
  if (row) revalidatePath(`/products/${row.product_slug}`);
}

export async function deletePartner(id) {
  const me = await requireAdmin();
  if (Number(id) === me.id) return;
  const sql = await db();
  await sql`delete from users where id = ${Number(id)} and role = 'partner'`;
  revalidatePath('/admin', 'layout');
}

export async function changePassword(_prev, formData) {
  const me = await requireAdmin();
  const current = String(formData.get('current') || '');
  const next = String(formData.get('next') || '');
  const confirm = String(formData.get('confirm') || '');
  if (next.length < 10) return { error: 'The new password must be at least 10 characters.' };
  if (next !== confirm) return { error: 'The new passwords do not match.' };
  const sql = await db();
  const [row] = await sql`select password_hash from users where id = ${me.id}`;
  if (!row || !(await checkPassword(current, row.password_hash))) return { error: 'Your current password is incorrect.' };
  await sql`update users set password_hash = ${await hashPassword(next)} where id = ${me.id}`;
  return { ok: 'Password changed.' };
}

export async function logout() {
  await endSession();
  redirect('/admin/login');
}
