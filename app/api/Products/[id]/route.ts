
import { NextResponse } from "next/server";

import connectDB from "../../../../lib/mongodb";
import tblproducts from "../../../../lib/models/tblproducts";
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

    const product = await tblproducts.findByIdAndUpdate(
      id,
      {
        Name: body.name,
        Category: body.category,
        Brand: body.brand,
        Price: Number(body.price) || 0,
        DiscountPrice: Number(body.discountPrice) || 0,
        Image: body.image ?? "",
        Description: body.description ?? "",
        IsActive: body.isActive,
      },
      { new: true }
    );

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product updated successfully",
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
// // POST: Insert a new product
// export async function POST(request: Request) {
//   try {
//     await connectDB();

//     const body = await request.json();

//     const product = await tblproducts.create({

//         Name:  body.name,
//   Category: body.category,
//   Brand:  body.brand,
//   Price:  body.price,
//   DiscountPrice:  body.discountPrice,
//   Image: body.image ,
//   Description:  body.description,
//   IsActive:  body.isActive


 
   
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Product saved successfully",
//         data: product,
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("POST product error:", error);

//       return NextResponse.json(
//     {
//       success: false,
//       message:
//         error instanceof Error
//           ? error.message
//           : "Unknown error",
//     },
//     { status: 500 }
//   );
//   }
// }
