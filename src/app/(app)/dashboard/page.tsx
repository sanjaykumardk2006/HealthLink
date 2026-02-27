'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  ArrowUpRight,
  Calendar,
  HeartPulse,
  Stethoscope,
} from 'lucide-react';
import Link from 'next/link';
import { appointments, Doctor, hospitals } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

const ConsultationChart = dynamic(() => import('./consultation-chart').then(mod => mod.ConsultationChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[250px] w-full" />,
})


export default function Dashboard() {
  const upcomingAppointments = appointments.filter(
    (a) => a.status === 'Upcoming'
  );

  const DoctorAvatar = ({ doctor }: { doctor: Doctor }) => {
    const avatar = PlaceHolderImages.find((img) => img.id === doctor.image);
    return (
      <Avatar>
        {avatar && <AvatarImage src={avatar.imageUrl} alt={doctor.name} />}
        <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
      </Avatar>
    );
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back, Alex!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a summary of your health and upcoming appointments.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4 font-headline">Our Partner Hospitals</h2>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {hospitals.map((hospital) => (
              <CarouselItem key={hospital.id} className="sm:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="overflow-hidden flex flex-col h-full">
                      <Image 
                          src={hospital.image} 
                          alt={hospital.name} 
                          width={400} 
                          height={250}
                          className="w-full h-48 object-cover" 
                          data-ai-hint="hospital exterior"
                      />
                      <CardHeader className="flex-grow">
                          <CardTitle className='text-lg'>{hospital.name}</CardTitle>
                          <CardDescription>{hospital.location}</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <Button className="w-full">Application Form</Button>
                      </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </section>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Appointments
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
            <p className="text-xs text-muted-foreground">
              appointments this month
            </p>
          </CardContent>
        </Card>
        <Card className="bg-primary text-primary-foreground">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Symptom Check</CardTitle>
            <HeartPulse className="h-4 w-4 text-primary-foreground/70" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Feeling unwell? Get an AI-powered analysis.
            </p>
            <Button variant="secondary" asChild className="w-full">
              <Link href="/symptom-checker">
                Start Symptom Checker <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Find a Doctor</CardTitle>
            <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-4">
              Need a consultation? Find the right specialist.
            </p>
            <Button variant="outline" asChild className="w-full">
               <Link href="/doctors">
                Browse Doctors <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Health Activity
            </CardTitle>
            <HeartPulse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+5%</div>
            <p className="text-xs text-muted-foreground">
              from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Consultation History</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
             <ConsultationChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
            <CardDescription>
              You have {upcomingAppointments.length} appointments scheduled.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between space-x-4"
                >
                  <div className="flex items-center space-x-4">
                    <DoctorAvatar doctor={appointment.doctor} />
                    <div>
                      <p className="text-sm font-medium leading-none">
                        {appointment.doctor.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.doctor.specialty}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {new Date(appointment.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.time}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <Calendar className="mx-auto h-12 w-12" />
                <p className="mt-4">No upcoming appointments.</p>
                <Button size="sm" variant="outline" className="mt-4" asChild>
                  <Link href="/doctors">Book Now</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
