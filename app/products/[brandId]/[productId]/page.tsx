import ProductDetailPage from "@/react-app/pages/ProductDetail";

export default async function Page({
  params,
}: {
  params: Promise<{ brandId: string; productId: string }>;
}) {
  const { brandId, productId } = await params;
  return <ProductDetailPage brandId={brandId} productId={productId} />;
}

