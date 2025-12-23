import BrandDetailPage from "@/react-app/pages/BrandDetail";

export default async function Page({ params }: { params: Promise<{ brandId: string }> }) {
  const { brandId } = await params;
  return <BrandDetailPage brandId={brandId} />;
}

