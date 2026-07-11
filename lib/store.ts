export type InquiryInput = {
  propertyId: string;
  name: string;
  email: string;
  message: string;
};

export type Inquiry = InquiryInput & {
  id: string;
  createdAt: string;
};

const inquiries: Inquiry[] = [];

export function addInquiry(input: InquiryInput): Inquiry {
  const inquiry: Inquiry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  };

  inquiries.unshift(inquiry);
  return inquiry;
}

export function getInquiries(): Inquiry[] {
  return inquiries;
}
