import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  
  const PRINTIFY_TOKEN = process.env.PRINTIFY_TOKEN;
  const SHOP_ID = process.env.PRINTIFY_SHOP_ID;

  if (!PRINTIFY_TOKEN || !SHOP_ID) {
    return NextResponse.json(
      { error: 'Missing Printify credentials' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();

    switch (action) {
      case 'upload':
        return await handleUpload(body, PRINTIFY_TOKEN);

      case 'create-product':
        return await handleCreateProduct(body, PRINTIFY_TOKEN, SHOP_ID);

      case 'publish':
        return await handlePublish(body, PRINTIFY_TOKEN, SHOP_ID);

      case 'get-product':
        return await handleGetProduct(searchParams.get('productId'), PRINTIFY_TOKEN, SHOP_ID);

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Printify API error:', error);
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  
  const PRINTIFY_TOKEN = process.env.PRINTIFY_TOKEN;
  const SHOP_ID = process.env.PRINTIFY_SHOP_ID;

  if (!PRINTIFY_TOKEN || !SHOP_ID) {
    return NextResponse.json(
      { error: 'Missing Printify credentials' },
      { status: 500 }
    );
  }

  if (action === 'get-product') {
    return await handleGetProduct(searchParams.get('productId'), PRINTIFY_TOKEN, SHOP_ID);
  }

  return NextResponse.json(
    { error: 'Invalid action for GET request' },
    { status: 400 }
  );
}

async function handleUpload(body: any, token: string) {
  const { imageUrl } = body;

  // Extract base64 from data URL
  const base64Data = imageUrl.split(',')[1];

  const payload = {
    file_name: 'design.png',
    contents: base64Data,
  };

  const response = await fetch(
    'https://api.printify.com/v1/uploads/images.json',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Upload failed: ${response.status} - ${error}`);
  }

  const result = await response.json();
  return NextResponse.json(result);
}

async function handleCreateProduct(
  body: any,
  token: string,
  shopId: string
) {
  const response = await fetch(
    `https://api.printify.com/v1/shops/${shopId}/products.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Create product failed: ${response.status} - ${error}`);
  }

  const result = await response.json();
  return NextResponse.json(result);
}

async function handlePublish(
  body: any,
  token: string,
  shopId: string
) {
  const { productId } = body;

  const response = await fetch(
    `https://api.printify.com/v1/shops/${shopId}/products/${productId}/publish.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: true,
        description: true,
        images: true,
        variants: true,
        tags: true,
        keyFeatures: true,
        shipping_template: true,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Publish failed: ${response.status} - ${error}`);
  }

  const result = await response.json();
  return NextResponse.json(result);
}

async function handleGetProduct(
  productId: string | null,
  token: string,
  shopId: string
) {
  if (!productId) {
    return NextResponse.json(
      { error: 'Product ID required' },
      { status: 400 }
    );
  }

  const response = await fetch(
    `https://api.printify.com/v1/shops/${shopId}/products/${productId}.json`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Get product failed: ${response.status} - ${error}`);
  }

  const result = await response.json();
  return NextResponse.json(result);
}