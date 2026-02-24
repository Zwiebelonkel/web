"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coffee, Pizza, Gift } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Reward = {
    name: string;
    cost: number;
    icon: React.ElementType;
};

const rewards: Reward[] = [
    { name: "Koffein-Trank", cost: 10, icon: Coffee },
    { name: "Stück der Stärkung", cost: 25, icon: Pizza },
    { name: "Schatztruhe des Zufalls", cost: 50, icon: Gift },
];

type RewardsShopProps = {
    totalCredits: number;
    onSpendCredits: (amount: number) => void;
};

export default function RewardsShop({ totalCredits, onSpendCredits }: RewardsShopProps) {
    const { toast } = useToast();

    const handleClaim = (reward: Reward) => {
        if (totalCredits >= reward.cost) {
            onSpendCredits(reward.cost);
            toast({
                title: "Belohnung eingefordert!",
                description: `Du hast ${reward.cost} Credits für ${reward.name} ausgegeben. Viel Spaß!`,
            });
        } else {
            toast({
                variant: "destructive",
                title: "Nicht genügend Credits!",
                description: `Du benötigst ${reward.cost - totalCredits} weitere Credits, um diese Belohnung zu erhalten.`,
            });
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Laden des Alchemisten</CardTitle>
                <CardDescription>Tausche deine hart verdienten Credits gegen legendäre Belohnungen ein.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {rewards.map((reward) => (
                    <div key={reward.name} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-4">
                            <reward.icon className="h-8 w-8 text-accent" />
                            <div>
                                <p className="font-semibold">{reward.name}</p>
                                <p className="text-sm text-muted-foreground">{reward.cost} Credits</p>
                            </div>
                        </div>
                        <Button onClick={() => handleClaim(reward)} disabled={totalCredits < reward.cost}>
                            Einfordern
                        </Button>
                    </div>
                ))}
            </CardContent>
            <CardFooter>
                <p className="text-sm text-muted-foreground w-full text-center">Der Alchemist braut bereits neue Tränke...</p>
            </CardFooter>
        </Card>
    );
}
