import { StudioShell } from '@/components/shared/studio-shell';
import { StudioProductsManager } from '@/features/marketing/components/studio-products-manager';
import { requireUser } from '@/server/auth/current-user';
import { getDatabase } from '@/server/database/client';
import { productDal } from '@/server/dal/products';
import { getDodoConfig } from '@/server/payments/dodo';

export const dynamic = 'force-dynamic';

export default async function StudioProductsPage() {
  const principal = await requireUser();
  const [{ products, orders }, dodo] = await Promise.all([
    productDal(getDatabase()).listForStudio(principal),
    Promise.resolve(getDodoConfig()),
  ]);

  return (
    <StudioShell>
      <StudioProductsManager
        initialProducts={products}
        initialOrders={orders}
        dodoStatus={{
          apiConfigured: Boolean(dodo.apiKey),
          webhookConfigured: Boolean(dodo.webhookSecret),
          environment: dodo.environment,
        }}
        canWrite={principal.role !== 'viewer'}
      />
    </StudioShell>
  );
}
