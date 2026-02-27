import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { doctors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mic, MicOff, PhoneOff, Send, Video, VideoOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ConsultationPage({ params }: { params: { id: string } }) {
  const doctor = doctors[0]; // mock doctor
  const videoPlaceholder = PlaceHolderImages.find(img => img.id === 'consultation-placeholder');
  const doctorAvatar = PlaceHolderImages.find(img => img.id === doctor.image);

  return (
    <div className="h-[calc(100vh-10rem)] bg-card rounded-lg border flex flex-col">
       <div className="p-4 border-b flex justify-between items-center">
           <div className="flex items-center gap-4">
              <Avatar>
                {doctorAvatar && <AvatarImage src={doctorAvatar.imageUrl} alt={doctor.name} />}
                <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">{doctor.name}</h2>
                <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
              </div>
           </div>
            <p className="text-sm text-muted-foreground">Consultation ID: {params.id}</p>
       </div>
      <div className="flex-1 grid md:grid-cols-3 lg:grid-cols-4 min-h-0">
        <div className="md:col-cols-2 lg:col-span-3 flex flex-col bg-black/90 relative">
          <div className="flex-1 relative">
            {videoPlaceholder && (
              <Image 
                src={videoPlaceholder.imageUrl} 
                alt={videoPlaceholder.description}
                fill
                className="object-cover"
                data-ai-hint={videoPlaceholder.imageHint}
              />
            )}
            <div className="absolute bottom-4 right-4 w-48 h-32 bg-background rounded-lg border overflow-hidden">
                <p className="text-sm text-center pt-2 text-muted-foreground">Your Video</p>
            </div>
          </div>
          <div className="bg-card/10 backdrop-blur-sm p-4 flex justify-center items-center gap-4">
            <Button variant="secondary" size="icon" className="rounded-full h-12 w-12">
              <Mic className="h-6 w-6" />
            </Button>
            <Button variant="secondary" size="icon" className="rounded-full h-12 w-12">
              <Video className="h-6 w-6" />
            </Button>
            <Button variant="destructive" size="icon" className="rounded-full h-12 w-12" asChild>
              <Link href="/appointments">
                <PhoneOff className="h-6 w-6" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="md:col-span-1 lg:col-span-1 flex flex-col border-l">
          <div className="p-4 border-b">
            <h3 className="font-semibold">Consultation Chat</h3>
          </div>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  {doctorAvatar && <AvatarImage src={doctorAvatar.imageUrl} alt={doctor.name} />}
                  <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="bg-muted p-3 rounded-lg max-w-xs">
                  <p className="text-sm">Hello! How are you feeling today? Please describe your symptoms in as much detail as possible.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 justify-end">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-xs">
                  <p className="text-sm">I've had a headache and a slight fever for two days.</p>
                </div>
                 <Avatar className="h-8 w-8">
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </ScrollArea>
          <div className="p-4 border-t">
            <div className="relative">
              <Input placeholder="Type a message..." className="pr-12" />
              <Button size="icon" variant="ghost" className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
