import './campaign.scss';
import campaigns from "@/mock/campaign.json";
import CookieConsent from '@/components/front/module/CookieConsent/CookieConsent';
import Quiz from '@/components/front/Quiz/Quiz';
import { notFound } from 'next/navigation'

// Las campañas salen del JSON: se generan como páginas estáticas.
export function generateStaticParams() {
    return campaigns.map(({ slug }) => ({ campaign: slug }));
}
export const dynamicParams = false;

export default async function Page({params}) {
    const { campaign: slug } = await params;
    const createCampaign = () => {
        const response = campaigns.find(campaign => campaign.slug === slug);
        return response;
    }

    const data = createCampaign();

    if(!data) return notFound()

    return <>
        <main>
            <Quiz data={data} />
        </main>
        <CookieConsent />
    </>
}