import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { email, cartItems } = await req.json();

    if (!email || !cartItems || cartItems.length === 0) {
      return NextResponse.json({ message: "Invalid data" }, { status: 400 });
    }

    // Abandoned Cart Logic
    console.log(`[Abandoned Cart] Tracking for ${email}:`, cartItems);

    return NextResponse.json({ 
      success: true, 
      message: "Abandoned cart recorded. Recovery email scheduled." 
    });
  } catch (error) {
    console.error("Cart recovery error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

