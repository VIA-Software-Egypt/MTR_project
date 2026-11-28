import { randomUUID } from 'node:crypto';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { put } from '@vercel/blob';
import { validateConsultation } from '../../data/consultations.js';

export const prerender = false;

const maxBytes = 8192;

async function readBody(request) {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return body + decoder.decode();
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

function result(request, status, data, message) {
  const headers = { 'Cache-Control': 'no-store' };
  if (request.headers.get('accept')?.includes('application/json')) {
    return Response.json(data, { status, headers });
  }
  const title = data.ok ? 'تم استلام طلبك' : 'طلب الاستشارة';
  return new Response(
    '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + ' | MAR.tech</title><main><h1>' + title + '</h1><p>' + message +
    '</p><a href="/#consultation">العودة إلى صفحة الاستشارة</a></main></html>',
    { status, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } },
  );
}

export async function POST({ request }) {
  const type = request.headers.get('content-type')?.split(';')[0].trim();
  if (type !== 'application/json' && type !== 'application/x-www-form-urlencoded') {
    return result(request, 415, { ok: false }, 'صيغة الطلب غير مدعومة.');
  }

  let values;
  try {
    const body = await readBody(request);
    if (body === null) return result(request, 413, { ok: false }, 'الطلب أكبر من الحجم المسموح.');
    values = type === 'application/json' ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body));
  } catch {
    return result(request, 400, { ok: false }, 'تعذّرت قراءة الطلب.');
  }

  const { data, errors } = validateConsultation(values);
  if (Object.keys(errors).length) {
    return result(request, 422, { ok: false, errors }, 'تأكّد من الاسم ورقم الهاتف وبيانات المشروع قبل الإرسال.');
  }

  const entry = { id: randomUUID(), receivedAt: new Date().toISOString(), ...data };
  try {
    if (process.env.VERCEL === '1') {
      await put(`consultations/${entry.id}.json`, JSON.stringify(entry), {
        access: 'private',
        contentType: 'application/json',
      });
    } else {
      const output = resolve(process.env.MARTECH_REQUEST_FILE || 'data/consultations.jsonl');
      await mkdir(dirname(output), { recursive: true, mode: 0o700 });
      await appendFile(output, JSON.stringify(entry) + '\n', { encoding: 'utf8', mode: 0o600, flush: true });
    }
  } catch (error) {
    console.error('Could not store consultation:', error.code || error.name);
    return result(request, 503, { ok: false }, 'تعذّر حفظ الطلب. جرّب مرة ثانية.');
  }

  return result(request, 201, { ok: true }, 'شكرًا لك. بنتواصل معك على الرقم الذي شاركته.');
}
