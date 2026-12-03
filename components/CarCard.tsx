import { ICar } from "@/types/car";
import Image from "next/image";
import Link from "next/link";

const currency = process.env.NEXT_PUBLIC_CURRENCY ?? "Rs.";

function Spec({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center text-sm text-muted-foreground">
      <Image src={icon} alt="" width={16} height={16} className="mr-2" />
      <span>{text}</span>
    </div>
  );
}
export default function CarCard({ car }: { car: ICar }) {
  return (
    <Link
      href={`/cars/${car._id}`}
      className="group block rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {car.isAvailable && (
          <p className="absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full">
            Available Now
          </p>
        )}
        <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
          <span className="font-semibold">
            {currency}
            {car.pricePerDay}
          </span>
          <span className="text-sm text-white/80"> / day</span>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-lg font-medium">
          {car.brand} {car.model}
        </h3>
        <p className="text-sm text-muted-foreground">
          {car.category} • {car.year}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-y-2 text-gray-600">
          <Spec
            icon="/assets/users_icon.svg"
            text={`${car.seating_capacity} Seats`}
          />
          <Spec icon="/assets/fuel_icon.svg" text={car.fuel_type} />
          <Spec icon="/assets/car_icon.svg" text={car.transmission} />
          <Spec icon="/assets/location_icon.svg" text={car.location} />
        </div>
      </div>
    </Link>
  );
}
