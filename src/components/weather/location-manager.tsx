'use client';

import { List, MapPin, Plus, Trash2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useLocations } from '@/hooks/use-locations';
import type { Location } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '../ui/separator';

interface LocationManagerProps {
  currentCity: string;
  onLocationSelect: (city: string) => void;
}

export function LocationManager({ currentCity, onLocationSelect }: LocationManagerProps) {
  const { locations, addLocation, removeLocation, isLoaded } = useLocations();
  const { toast } = useToast();

  const handleAddCurrentLocation = () => {
    const result = addLocation(currentCity);
    toast({
        title: result.success ? "Location Added" : "Oops!",
        description: result.message,
        variant: result.success ? "default" : "destructive",
    });
  };

  const handleRemoveLocation = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (locations.length <= 1) {
        toast({
            title: "Cannot Remove",
            description: "You must have at least one location.",
            variant: "destructive",
        });
        return;
    }
    removeLocation(id);
    toast({
        title: "Location Removed",
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <List className="h-5 w-5" />
          <span className="sr-only">Manage Locations</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Manage Locations</SheetTitle>
        </SheetHeader>
        <div className="py-4">
          <Button onClick={handleAddCurrentLocation} className="w-full">
            <Plus className="mr-2 h-4 w-4" /> Add Current Location
          </Button>
        </div>
        <Separator />
        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="flex flex-col gap-2 py-4">
            {isLoaded ? (
              locations.map((loc: Location) => (
                <div
                  key={loc.id}
                  onClick={() => onLocationSelect(loc.city)}
                  className="group flex cursor-pointer items-center justify-between rounded-lg p-3 transition-colors hover:bg-accent"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{loc.city}</span>
                  </div>
                  {loc.city.toLowerCase() !== currentCity.toLowerCase() && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 opacity-0 group-hover:opacity-100"
                      onClick={(e) => handleRemoveLocation(e, loc.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))
            ) : (
              <p>Loading locations...</p>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
