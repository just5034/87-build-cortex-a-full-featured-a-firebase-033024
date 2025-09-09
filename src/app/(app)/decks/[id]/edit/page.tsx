import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EditDeckPage() {
    return (
        <div className="flex items-center justify-center h-[calc(100vh-200px)]">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Deck editing functionality is under construction.</p>
                </CardContent>
            </Card>
        </div>
    )
}
