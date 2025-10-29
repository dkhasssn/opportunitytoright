import ImpactMap from '@/components/impact/impact-map';
import { impactLocations } from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Users, Droplets } from 'lucide-react';

const impactStats = [
    {
        icon: Users,
        value: "10,000+",
        label: "Lives Touched"
    },
    {
        icon: BarChart,
        value: "$500k+",
        label: "Funds Raised"
    },
    {
        icon: Droplets,
        value: "5",
        label: "Villages Supported"
    }
]

export default function ImpactPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Visualizing Our Impact
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
          Every donation creates a ripple of change. See where your generosity has traveled and the lives it has transformed across the globe.
        </p>
      </div>

      <Card className="mt-12">
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x">
          {impactStats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-4 text-center">
              <stat.icon className="h-10 w-10 text-primary mb-3" />
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </CardContent>
      </Card>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-center mb-6">Our Global Footprint</h2>
        <Card>
            <CardContent className="p-2 md:p-6">
                 <ImpactMap locations={impactLocations} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
