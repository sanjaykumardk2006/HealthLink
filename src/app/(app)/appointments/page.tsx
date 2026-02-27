import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { appointments, Doctor } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, Clock, Video } from 'lucide-react';
import Link from 'next/link';
import { memo } from 'react';

const AppointmentCard = memo(({ appointment }: { appointment: { id: string, doctor: Doctor, date: string, time: string, status: 'Upcoming' | 'Past', consultationId: string } }) => {
  const avatar = PlaceHolderImages.find((img) => img.id === appointment.doctor.image);
  const isUpcoming = appointment.status === 'Upcoming';

  return (
    <Card>
      <CardContent className="pt-6 grid md:grid-cols-3 gap-4 items-center">
        <div className="flex items-center gap-4 md:col-span-1">
          <Avatar className="w-16 h-16">
            {avatar && <AvatarImage src={avatar.imageUrl} alt={appointment.doctor.name} />}
            <AvatarFallback>{appointment.doctor.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{appointment.doctor.name}</p>
            <p className="text-sm text-muted-foreground">{appointment.doctor.specialty}</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm md:col-span-1 md:justify-center">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span>{new Date(appointment.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{appointment.time}</span>
          </div>
        </div>
        <div className="flex gap-2 md:col-span-1 md:justify-end">
          {isUpcoming ? (
            <>
              <Button variant="outline" size="sm">Reschedule</Button>
              <Button size="sm" asChild>
                <Link href={`/consultation/${appointment.consultationId}`}>
                    <Video className="mr-2 h-4 w-4"/>
                    Join Call
                </Link>
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm">View Details</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
});
AppointmentCard.displayName = 'AppointmentCard';

export default function AppointmentsPage() {
  const upcomingAppointments = appointments.filter((a) => a.status === 'Upcoming');
  const pastAppointments = appointments.filter((a) => a.status === 'Past');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Appointments</h1>
        <p className="text-muted-foreground">Manage your upcoming and past consultations.</p>
      </div>
      <Tabs defaultValue="upcoming">
        <TabsList className="grid w-full grid-cols-2 sm:w-[400px]">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="space-y-4 mt-6">
          {upcomingAppointments.length > 0 ? (
            upcomingAppointments.map((app) => <AppointmentCard key={app.id} appointment={app} />)
          ) : (
            <Card className="flex flex-col items-center justify-center py-20 text-center">
              <CardHeader>
                <CardTitle>No Upcoming Appointments</CardTitle>
                <CardDescription>You have no appointments scheduled.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <Link href="/doctors">Book a New Appointment</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="past" className="space-y-4 mt-6">
          {pastAppointments.length > 0 ? (
            pastAppointments.map((app) => <AppointmentCard key={app.id} appointment={app} />)
          ) : (
            <Card className="flex flex-col items-center justify-center py-20 text-center">
              <CardHeader>
                <CardTitle>No Past Appointments</CardTitle>
                <CardDescription>Your consultation history will appear here.</CardDescription>
              </CardHeader>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
