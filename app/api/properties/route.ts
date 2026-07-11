import { NextRequest, NextResponse } from "next/server";
import { properties, PropertyType } from "@/lib/data";

const propertyTypes: PropertyType[] = ["apartment", "house", "condo"];

export function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");

  if (type && !propertyTypes.includes(type as PropertyType)) {
    return NextResponse.json(
      { error: "Invalid property type." },
      { status: 400 }
    );
  }

  const filteredProperties = type
    ? properties.filter((property) => property.type === type)
    : properties;

  return NextResponse.json({ properties: filteredProperties });
}
