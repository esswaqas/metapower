
import { NextResponse } from "next/server";

import connectDB from "../../../lib/mongodb";
import tblBrand from "../../../lib/models/tblBrand";

// GET: Retrieve all products
export async function GET() {
  try {
    await connectDB();

    const products = await tblBrand.find({}).lean();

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

    const product = await tblBrand.create({
  Name:  body.name,
  Image:  body.image,
  IsActive:body.isActive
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
