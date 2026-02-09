import { BookingForm } from "@/components/booking-form";

export default function BookPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Book Your Cleaning Service</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Get a personalized plan and an instant quote in just a few steps.
        </p>
      </div>
      <BookingForm />
    </div>
  );
}
