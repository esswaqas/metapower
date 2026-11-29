
import { NextResponse } from "next/server";

import connectDB from "../../../lib/mongodb";
import tblproducts from "../../../lib/models/tblproducts";

// GET: Retrieve all products
export async function GET() {
  try {
    await connectDB();

    const products = await tblproducts.find({}).lean();

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
  console.error("GET products error:", error);

  return NextResponse.json(
    {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unknown error",
    },
    { status: 500 }
  );
}
    
}

// POST: Insert a new product
export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const product = await tblproducts.create({

        Name:  body.name,
  Category: body.category,
  Brand:  body.brand,
  Price:  body.price,
  DiscountPrice:  body.discountPrice,
  Image: body.image ,
  Description:  body.description,
  IsActive:  body.isActive


 
   
    });

    return NextResponse.json(
      {
        success: true,
        message: "Product saved successfully",
        data: product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST product error:", error);

      return NextResponse.json(
    {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unknown error",
    },
    { status: 500 }
  );
  }
}
