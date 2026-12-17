 import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "../../../lib/mongodb";
import tblCategory from "../../../lib/models/tblCategory";

//export const dynamic = "force-dynamic";

function errorResponse(label: string, error: unknown) {
  console.error(label, error);
  return NextResponse.json(
    {
      success: false,
      message: error instanceof Error ? error.message : "Unknown error",
    },
    { status: 500 }
  );
}

// GET: all brands, or one brand when ?id= is given
export async function GET(request: Request) {
  

  try
   {
    await connectDB();
    const id = new URL(request.url).searchParams.get("id");
    if (!id) {
      const brands = await tblCategory.find({}).lean();
      return NextResponse.json({ success: true, data: brands });
    }
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid category id" },
        { status: 400 }
      );
    }
    const brand = await tblCategory.findById(id).lean();
    if (!brand) {
      return NextResponse.json(
        { success: false, message: "Category not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: brand });
  } catch (error) {
    return errorResponse("GET brand error:", error);
  }
}
// POST: insert a new brand
export async function POST(request: Request)
 {
  try {
    await connectDB();
    const body = await request.json();
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { success: false, message: "Category name is required" },
        { status: 400 }
      );
    }
    const brand = await tblCategory.create({
      Name: body.name.trim(),
      Image: body.image ?? "",
      IsActive: body.isActive ?? true,
    });
    return NextResponse.json(
      { success: true, message: "Category saved successfully", data: brand },
      { status: 201 }
    );
  } catch (error) {
    return errorResponse("POST brand error:", error);
  }
}

// PUT: update a brand by ?id=
export async function PUT(request: Request) {
  try {
    await connectDB();

    const id = new URL(request.url).searchParams.get("id");

    if (!id || !mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid brand id" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const brand = await tblCategory.findByIdAndUpdate(
      id,
      {
        Name: body.name,
       Image: body.image ?? "",
        IsActive: body.isActive,
      },
      { new: true, runValidators: true }
    );

    if (!brand) {
      return NextResponse.json(
        { success: false, message: "Category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Category updated successfully",
      data: brand,
    });
  } catch (error) {
    return errorResponse("PUT brand error:", error);
  }
}

// DELETE: remove a brand by ?id=
export async function DELETE(request: Request) {
  try {
    debugger
    await connectDB();

    const id = new URL(request.url).searchParams.get("id");

    if (!id || !mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid brand id" },
        { status: 400 }
      );
    }

    const deleted = await tblCategory.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    return errorResponse("DELETE brand error:", error);
  }
}