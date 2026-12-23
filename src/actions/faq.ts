"use server"

import { faqs } from "../mock/faq";

export async function getFAQs() {
  return faqs;
}

export async function getFAQ(id: string) {
  return faqs.find(f => f.id === id) || null;
}
