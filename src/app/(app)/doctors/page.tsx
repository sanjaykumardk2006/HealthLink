'use client';

import { useState, useMemo, memo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { doctors, hospitals, specialties, type Doctor } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search, Star } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';

const DoctorCard = memo(({ doctor }: { doctor: Doctor }) => {
  const avatar = PlaceHolderImages.find((img) => img.id === doctor.image);
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6 flex flex-col items-center text-center">
        <Avatar className="w-24 h-24 mb-4">
          {avatar && <AvatarImage src={avatar.imageUrl} alt={doctor.name} />}
          <AvatarFallback>{doctor.name.substring(0, 2)}</AvatarFallback>
        </Avatar>
        <h3 className="text-lg font-semibold">{doctor.name}</h3>
        <p className="text-primary">{doctor.specialty}</p>
        <p className="text-sm text-muted-foreground">{doctor.hospital}</p>
        <div className="flex items-center gap-1 mt-2">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="font-semibold">{doctor.rating}</span>
          <span className="text-sm text-muted-foreground">({doctor.reviews} reviews)</span>
        </div>
        <Button className="mt-4 w-full">Book Appointment</Button>
      </CardContent>
    </Card>
  );
});
DoctorCard.displayName = 'DoctorCard';


export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty.toLowerCase() === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });
  }, [searchTerm, selectedSpecialty]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Find a Doctor</h1>
        <p className="text-muted-foreground">Search our directory of trusted medical professionals.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by name or specialty..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
          <SelectTrigger className="w-full sm:w-[240px]">
            <SelectValue placeholder="All Specialties" />
          </SelectTrigger>
          <SelectContent>
            {specialties.map(spec => (
              <SelectItem key={spec.value} value={spec.value}>
                <div className="flex items-center gap-2">
                  <spec.icon className="h-4 w-4" />
                  {spec.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4 font-headline">Doctors ({filteredDoctors.length})</h2>
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>No doctors found matching your criteria.</p>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 font-headline">Our Partner Hospitals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hospitals.map((hospital) => (
            <Card key={hospital.id} className="overflow-hidden">
                <Image 
                    src={hospital.image} 
                    alt={hospital.name} 
                    width={400} 
                    height={250}
                    loading="lazy"
                    className="w-full h-auto object-cover" 
                    data-ai-hint="hospital exterior"
                />
                <CardHeader>
                    <CardTitle className='text-lg'>{hospital.name}</CardTitle>
                    <CardDescription>{hospital.location}</CardDescription>
                </CardHeader>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
