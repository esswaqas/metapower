
import { NextResponse } from "next/server";

import connectDB from "../../../../lib/mongodb";
import tblbrands from "../../../../lib/models/tblBrand";
import mongoose from "mongoose";
 
 
 
 
 
 
 

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    
    await connectDB();
     debugger
    const { id } = await params;
        

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product id" },
        { status: 400 }
      );
    }
    const body = await request.json();

    const product = await tblbrands.findByIdAndUpdate(
      id,
      {
Name:  body.name,
  Image:  body.image,
  IsActive:body.isActive
      },
      { new: true }
    );

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Brand not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Brand updated successfully",
      data: product,
    });
  } catch (error) {
    console.error("PUT product error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
 
