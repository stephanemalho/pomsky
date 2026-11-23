import { Badge } from "@/components/ui/badge";
import { getPuppyBreed, getPuppyBreedLabel, type Puppy } from "./puppies";

export function PuppyBreedBadge({ puppy }: { puppy: Puppy }) {
    const isPomsky = getPuppyBreed(puppy) === "Pomsky";
    const colors = isPomsky
        ? "border-blue-200 bg-blue-100 text-blue-950 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-100"
        : "border-amber-200 bg-amber-100 text-amber-950 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100";

    return (
        <Badge variant="outline" className={`whitespace-normal px-3 py-1 font-bold ${colors}`}>
            {getPuppyBreedLabel(puppy)}
        </Badge>
    );
}
