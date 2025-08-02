import { NextResponse, type NextRequest } from "next/server";
import { connectToDB } from "@/lib/mongoose";
import { Response } from "@/models/response";

export async function POST(request: NextRequest) {
  try {
    await connectToDB();
    const body = await request.json();
    const responseData = { ...body };

    const response = new Response(responseData);
    await response.save();

    const responsee = {
      success: true,
      message: "Connected successfully",
    };
    return NextResponse.json(responsee, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        error: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
