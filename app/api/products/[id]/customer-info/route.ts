import { currentUser, requireUserResponse } from '@/lib/auth';
import { cardAccessFor, isCustomerLanguage } from '@/domain/customer-info/customer-info';
import { getCustomerInfoCards } from '@/repositories/customer-info-repository';
import { logEvent, requestId } from '@/infrastructure/logging/structured-logger';
import { incrementMetric } from '@/infrastructure/observability/metrics';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) return requireUserResponse();
  const { id } = await params;
  const productId = Number(id);
  const language = new URL(req.url).searchParams.get('lang') ?? 'en';
  if (!Number.isSafeInteger(productId) || productId <= 0 || !isCustomerLanguage(language)) {
    return Response.json({ error: 'invalid request' }, { status: 400 });
  }

  // 404: inactive, private, or missing product. 204: no complete card in this language.
  // 403: a medicine's card, which only admins may read (dose and limits are for
  // a 薬剤師 or 登録販売者). Enforced here, not only in the UI.
  const result = await getCustomerInfoCards(productId, language, cardAccessFor(user));
  if (result.status === 'not_found') return Response.json({ error: 'product not found' }, { status: 404 });
  if (result.status === 'restricted') {
    return Response.json({ error: 'medicine_restricted' }, { status: 403, headers: { 'cache-control': 'private, no-store' } });
  }
  if (result.status === 'unavailable') {
    incrementMetric('customer_info.unavailable');
    logEvent('customer_info_unavailable', { requestId: requestId(req), userId: user.id, productId, language });
    return new Response(null, { status: 204, headers: { 'x-available-languages': result.available_languages.join(',') } });
  }
  return Response.json({ items: result.items }, { headers: { 'cache-control': 'private, no-store' } });
}
