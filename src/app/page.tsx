import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  CheckCircle2,
  ChevronRight,
  Home as HomeIcon,
  Building2,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const residentialFeatures = {
  whatWeCover: [
    {
      title: 'Living Rooms & Bedrooms',
      items: [
        'Dusting furniture, shelves, and décor',
        'Vacuuming and mopping floors',
        'Cleaning switches, doors, and handles',
      ],
    },
    {
      title: 'Kitchen Cleaning',
      items: [
        'Countertops and cabinets (exterior)',
        'Sink and faucet sanitization',
        'Stove, microwave, and appliance exterior cleaning',
        'Trash removal',
      ],
    },
    {
      title: 'Bathrooms',
      items: [
        'Toilet, sink, and shower sanitization',
        'Mirror and glass cleaning',
        'Tile and floor cleaning',
      ],
    },
  ],
  additionalOptions: [
    'Deep cleaning',
    'Move-in / Move-out cleaning',
    'Post-renovation cleaning',
    'Weekly, bi-weekly, or monthly schedules',
  ],
  whyChooseUs: [
    'Trusted and background-checked staff',
    'Safe and eco-friendly products',
    'Flexible scheduling',
    'Attention to detail',
    '100% satisfaction focused',
  ],
};

const commercialFeatures = {
  industries: [
    'Offices & Corporate Buildings',
    'Retail Stores',
    'Restaurants & Cafés',
    'Clinics & Healthcare Facilities',
    'Schools & Educational Institutes',
    'Warehouses & Commercial Spaces',
  ],
  whatWeCover: [
    {
      title: 'Office & Workspace Cleaning',
      items: [
        'Desks, chairs, and common areas',
        'Floor vacuuming and mopping',
        'Trash and recycling management',
      ],
    },
    {
      title: 'Washroom & Pantry Cleaning',
      items: ['Full sanitization and disinfection', 'Restocking consumables (on request)'],
    },
    {
      title: 'High-Touch Surface Disinfection',
      items: ['Door handles, elevators, switches', 'Reception desks and meeting rooms'],
    },
  ],
  benefits: [
    'Professional appearance',
    'Healthier work environment',
    'Reduced sick days',
    'Reliable and trained cleaning staff',
    'Consistent quality control',
  ],
};

const faqItems = [
    {
        question: "How do I book a service?",
        answer: "You can book a service directly through our website by clicking on the 'Book Now' or 'Get a Quote' buttons. This will take you to our booking form where you can customize your cleaning plan, select a date and time, and get an instant price estimate."
    },
    {
        question: "Are your cleaning products safe for pets and children?",
        answer: "Yes, we prioritize the health and safety of your family, including your pets. We use safe, eco-friendly cleaning products that are effective without being harsh."
    },
    {
        question: "Can I customize my cleaning plan?",
        answer: "Absolutely! Our 'Book Now' page includes an AI-powered tool to help you generate a custom cleaning plan based on your specific needs. You can specify areas to focus on, types of cleaning required, and any other preferences."
    },
    {
        question: "Do I need to be home during the cleaning?",
        answer: "No, you don't need to be home. Most of our clients provide us with a key or a code to access their property. All our staff are background-checked and fully trustworthy."
    }
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-cleaning');
  const residentialImage = PlaceHolderImages.find((img) => img.id === 'residential-cleaning');
  const commercialImage = PlaceHolderImages.find((img) => img.id === 'commercial-cleaning');

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
              Keep Your Spaces Spotless, Healthy, and Welcoming.
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white/90">
              We provide reliable, high-quality cleaning solutions designed for your home and workplace.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/book">
                  Get a Free Quote <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                <Link href="/#services">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">
                Our Cleaning Services
              </h2>
              <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                Whether it’s your home or your workplace, our trained professionals deliver consistent results.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Residential Service Card */}
              <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  {residentialImage && (
                    <Image
                      src={residentialImage.imageUrl}
                      alt={residentialImage.description}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                      data-ai-hint={residentialImage.imageHint}
                    />
                  )}
                  <div className="p-6">
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <HomeIcon className="text-primary" />
                      Residential Cleaning
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <p className="text-muted-foreground mb-4">
                    Designed to give homeowners peace of mind and more free time. We take care of every detail.
                  </p>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>What We Cover</AccordionTrigger>
                      <AccordionContent>
                        {residentialFeatures.whatWeCover.map((section, i) => (
                          <div key={i} className="mb-3 last:mb-0">
                            <h4 className="font-semibold mb-1">{section.title}</h4>
                            <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                              {section.items.map((item, j) => <li key={j}>{item}</li>)}
                            </ul>
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Additional Options</AccordionTrigger>
                      <AccordionContent>
                         <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                            {residentialFeatures.additionalOptions.map((item, j) => <li key={j}>{item}</li>)}
                          </ul>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger>Why Choose Us</AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {residentialFeatures.whyChooseUs.map((item, j) => (
                            <li key={j} className="flex items-center gap-2 text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary" /> <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>

              {/* Commercial Service Card */}
              <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  {commercialImage && (
                    <Image
                      src={commercialImage.imageUrl}
                      alt={commercialImage.description}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover"
                      data-ai-hint={commercialImage.imageHint}
                    />
                  )}
                   <div className="p-6">
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <Building2 className="text-primary" />
                      Commercial Cleaning
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                   <p className="text-muted-foreground mb-4">
                    Maintain a professional image and a hygienic workplace, boosting productivity and impressing clients.
                  </p>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Industries We Serve</AccordionTrigger>
                       <AccordionContent>
                         <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                            {commercialFeatures.industries.map((item, j) => <li key={j}>{item}</li>)}
                          </ul>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Our Services Include</AccordionTrigger>
                       <AccordionContent>
                        {commercialFeatures.whatWeCover.map((section, i) => (
                          <div key={i} className="mb-3 last:mb-0">
                            <h4 className="font-semibold mb-1">{section.title}</h4>
                            <ul className="space-y-1 list-disc list-inside text-muted-foreground">
                              {section.items.map((item, j) => <li key={j}>{item}</li>)}
                            </ul>
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger>Benefits for Your Business</AccordionTrigger>
                       <AccordionContent>
                        <ul className="space-y-2">
                          {commercialFeatures.benefits.map((item, j) => (
                            <li key={j} className="flex items-center gap-2 text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary" /> <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 md:py-24 bg-card">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Frequently Asked Questions</h2>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Have questions? We have answers.
                    </p>
                </div>
                <Accordion type="single" collapsible className="w-full">
                    {faqItems.map((item, i) => (
                         <AccordionItem value={`item-${i}`} key={i}>
                            <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                            <AccordionContent>
                                <p className="text-muted-foreground">{item.answer}</p>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
      </main>
    </div>
  );
}
