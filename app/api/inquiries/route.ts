import { NextResponse } from "next/server";
import { properties } from "@/lib/data";
import { addInquiry, getInquiries, InquiryInput } from "@/lib/store";

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function GET() {
  return NextResponse.json({ inquiries: getInquiries() });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Partial<InquiryInput> | null;

  if (
    !body ||
    !isString(body.propertyId) ||
    !isString(body.name) ||
    !isString(body.email) ||
    !isString(body.message)
  ) {
    return NextResponse.json(
      { error: "Property, name, email, and message are required." },
      { status: 400 }
    );
  }

  const propertyExists = properties.some((property) => property.id === body.propertyId);

  if (!propertyExists) {
    return NextResponse.json(
      { error: "Selected property was not found." },
      { status: 404 }
    );
  }

  const inquiry = addInquiry({
    propertyId: body.propertyId.trim(),
    name: body.name.trim(),
    email: body.email.trim(),
    message: body.message.trim()
  });

  return NextResponse.json({ inquiry }, { status: 201 });
}
