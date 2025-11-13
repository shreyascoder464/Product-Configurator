export const dynamic = 'force-dynamic';

import { Metadata } from 'next';
import { SAMPLE_PRODUCT } from '@/lib/product-data'; // Assuming path alias
import { Product, ProductVariant } from '@/types/product'; // Assuming path alias
import ProductConfigurator from '@/components/product/ProductConfigurator'; // Assuming path alias


interface MetadataProps {
  params: { slug: string }; // 'slug' is available but not used for metadata here
  searchParams: { [key: string]: string | undefined };
}

/**
 * Generates dynamic metadata based on the selected product variant.
 */
export async function generateMetadata({ searchParams }: MetadataProps): Promise<Metadata> {
  // 1. "Fetch" the product data
  const resolvedSearchParams = await (searchParams || {})
  const color = resolvedSearchParams?.color;
  const size = resolvedSearchParams?.size;
  const product = SAMPLE_PRODUCT;

  // 2. Find the specific variant based on search params
  const { variants, options: productOptions } = product;
  const optionIds = productOptions.map(opt => opt.id);

  const selectedVariant = variants.find(variant => {
    // Now compare against the local, resolved variables
    return variant.options['color'] === color && variant.options['size'] === size;
  });

  // fix for metadataBase warning
  // In production, change this to actual domain
  const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ||'http://localhost:3000');

  if (selectedVariant) {
    // --- SUCCESS: Variant was found ---

    // 3. Create dynamic title: "Product Name - Option1Value Option2Value"
    // We use product.options to ensure consistent ordering (e.g., "Red Large")
    const optionValues = product.options
      .map(opt => selectedVariant.options[opt.id])
      .join(' ');

    const title = `${product.name} - ${optionValues}`;
    const imageUrl = selectedVariant.imageUrl;

    return {
      title: title,
      metadataBase: metadataBase,
      openGraph: {
        title: title,
        description: product.description,
        images: [{ url: new URL(imageUrl, metadataBase) }], // Use the specific variant's image
      },
    };
  }

  // --- FALLBACK: No matching variant found ---

  // 4. Use base product name and a default image
  // We'll use the first variant's image as the default
  const defaultImage = product.variants[0]?.imageUrl || '/images/default-product-image.jpg';

  return {
    title: product.name,
    metadataBase: metadataBase,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: new URL(defaultImage, metadataBase) }],
    },
  };
}


// Page Component

interface ProductPageProps {
  // Page components receive searchParams by default
  searchParams?: { [key: string]: string | undefined };
}

/**
 * Server Component for the Product Detail Page.
 * It fetches product data and passes it and the searchParams
 * to the client-side ProductConfigurator.
 */
export default async function ProductPage({ searchParams }: ProductPageProps) {
  // "Fetch" data
  const product = SAMPLE_PRODUCT;

  // Use the 'use' hook to unwrap the dynamic searchParams
  // This is the correct way to handle this in a Server Component.
  const resolvedSearchParams = await (searchParams || {});

  // Now create the clean object from the RESOLVED params
  const cleanSearchParams = {
    color: resolvedSearchParams?.color,
    size: resolvedSearchParams?.size,
  };

  // Render the Client Component, passing down the product data
  // and the searchParams. The client component will use the
  // searchParams to set its initial selected state.
  return (
    <main>
      <ProductConfigurator
        product={product}
        searchParams={cleanSearchParams}
      />
    </main>
  );
}