import Features from "@/components/features/Features";
import AppHeader from "@/components/header/Header";
import { API_FAQ, API_FEATURES, API_PRICING } from "../../server/api";
import { Feature } from "../../types";
import Details from "@/components/details/Details";
import Invitation from "@/components/invitation/Invitation";
import Pricing from "@/components/pricing/Pricing";
import FAQ from "@/components/faqs/FAQ";

export const metadata = {
  title: "Home",
};

export default async function Home() {
  const features = await getFeatures();
  const pricing = await getPricing();
  const faq = await getFAQ();
  return (
    <div>
      <AppHeader />

      <Features items={features} />

      <Details />

      <Invitation />

      <Pricing items={pricing} />

      <FAQ items={faq} />
    </div>
  );
}

export async function getFeatures() {
  const data = await fetch(API_FEATURES);
  const features = await data.json();

  return features;
}

export async function getPricing() {
  const data = await fetch(API_PRICING);
  const pricing = await data.json();

  return pricing;
}

export async function getFAQ() {
  const data = await fetch(API_FAQ);
  const faq = await data.json();

  return faq;
}
