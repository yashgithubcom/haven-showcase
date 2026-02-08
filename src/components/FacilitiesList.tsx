import { motion } from "framer-motion";
import { School, Hospital, Store, ShoppingBag, Train } from "lucide-react";

interface Facility {
  name: string;
  icon: string;
  distance: string;
  time: string;
}

interface FacilitiesListProps {
  facilities: Facility[];
  projectName: string;
}

const iconMap: Record<string, React.ReactNode> = {
  school: <School className="w-5 h-5" />,
  hospital: <Hospital className="w-5 h-5" />,
  store: <Store className="w-5 h-5" />,
  mall: <ShoppingBag className="w-5 h-5" />,
  train: <Train className="w-5 h-5" />,
};

const FacilitiesList = ({ facilities, projectName }: FacilitiesListProps) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {facilities.map((facility, i) => (
          <motion.div
            key={facility.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors duration-300 group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              {iconMap[facility.icon] || <Store className="w-5 h-5" />}
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">{facility.name}</p>
              <p className="text-sm text-muted-foreground">
                {facility.distance} • {facility.time} drive
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-muted-foreground">from {projectName}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Map Placeholder */}
      <div className="mt-6 rounded-2xl overflow-hidden border border-border bg-secondary/30 aspect-[16/9] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <Train className="w-8 h-8 text-primary" />
          </div>
          <p className="text-muted-foreground font-medium">Interactive Map</p>
          <p className="text-sm text-muted-foreground/70 mt-1">
            Explore nearby facilities with route navigation
          </p>
        </div>
      </div>
    </div>
  );
};

export default FacilitiesList;
