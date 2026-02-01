// app/product/[slug]/page.tsx
import React from "react"
import Head from "next/head"
import { products, Product } from "../../../data/products"

interface ProductPageProps {
  params: {
    slug: string
  } | Promise<{ slug: string }>
}

export const dynamic = "force-dynamic" // force SSR

// Make this async to unwrap params
export async function generateMetadata({ params }: ProductPageProps) {
  const resolvedParams = await params
  const product = products[resolvedParams.slug]

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: product.title,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.image],
      type: "website",
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params
  const product: Product | undefined = products[resolvedParams.slug]

  if (!product) {
    return (
      <main>
        <h1>Product Not Found</h1>
      </main>
    )
  }

  return (
    <>
      <Head>
        <title>{product.title}</title>
        <meta property="og:title" content={product.title} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.image} />
        <meta property="og:type" content="product" />
      </Head>

      <main>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <img src={product.image} alt={product.title} style={{ maxWidth: 300 }} />
      </main>
    </>
  )
}
