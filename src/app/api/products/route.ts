import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let query = {};
    if (category) {
      query = { ...query, category };
    }
    if (search) {
      query = {
        ...query,
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const products = await Product.find(query);
    return NextResponse.json(products);
  } catch (error) {
    console.error('Products GET error:', error);
    // Fallback: return a small sample set so the site remains usable when DB is down
    const fallback = [
      {
        _id: 'fallback-1',
        name: 'Sample Tee',
        price: 19.99,
        images: ['/placeholder.jpg'],
        category: 'men',
        description: 'Sample product (offline)'
      },
      {
        _id: 'fallback-2',
        name: 'Cozy Baby Onesie',
        price: 14.5,
        images: ['/placeholder.jpg'],
        category: 'newborn',
        description: 'Sample product (offline)'
      }
    ];
    return NextResponse.json(fallback);
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();
    const product = new Product(body);
    await product.save();
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}