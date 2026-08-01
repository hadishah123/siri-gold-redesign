import { NextResponse } from "next/server";

const TROY_OUNCE = 31.1034768;

export async function GET() {
  try {
    const response = await fetch(
      "https://api.gold-api.com/price/XAU/INR",
      {
        next: {
          revalidate: 30,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch gold price");
    }

    const data = await response.json();

    const gram = data.price / TROY_OUNCE;
    const tola = gram * 10; // As per your requirement

    return NextResponse.json({
      gram,
      tola,
      updatedAt: data.updatedAtReadable,
      currency: data.currencySymbol,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch gold rate" },
      { status: 500 }
    );
  }
}