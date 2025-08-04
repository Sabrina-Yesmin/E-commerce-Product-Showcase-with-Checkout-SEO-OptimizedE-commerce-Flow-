// src/app/product/[id]/page.tsx

import Image from 'next/image';
import Navbar from '@/components/Navbar';
import AddToCartButton from '@/components/AddToCartButton';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

// Fetch product by ID
async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    return null;
  }
}

// Metadata for SEO
// Next.js 15-এ params এখন একটি Promise, তাই এটিকে await করতে হবে।
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.id);
  
  if (!product) {
    return {
      title: 'Product Not Found',
      description: 'The product you are looking for does not exist.',
    };
  }
  return {
    title: product.title,
    description: product.description,
  };
}

// Main Product Details Page
// এখানেও params একটি Promise, তাই এটিকে await করে ব্যবহার করতে হবে।
export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-4 mt-10 flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2">
          <Image
            src={product.image}
            alt={product.title}
            width={500}
            height={500}
            className="object-contain mx-auto"
          />
        </div>
        <div className="w-full md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-xl text-gray-700">${product.price}</p>
          <p className="text-sm text-gray-600">{product.description}</p>
          <p className="text-sm text-gray-500 italic">Category: {product.category}</p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </>
  );
}