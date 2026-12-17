import { redirect } from 'next/navigation';

// La raíz lleva directo a la campaña de demostración.
export default function Home() {
    redirect('/new-campaign');
}
