
import { NextResponse } from "next/server";

import connectDB from "../../../../lib/mongodb";
import tblCategory from "../../../../lib/models/tblCategory";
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
        { success: false, message: "Invalid Category id" },
        { status: 400 }
      );
    }
    const body = await request.json();

    const product = await tblCategory.findByIdAndUpdate(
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
        { success: false, message: "Category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Category updated successfully",
      data: product,
    });
  } catch (error) {
    console.error("PUT Category error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
 
