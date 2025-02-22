
import { Card } from "@/components/ui/card"
import { ReactNode } from "react"

interface ContentCardProps {
  title: string;
  children: ReactNode;
}

export const ContentCard = ({ title, children }: ContentCardProps) => {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="text-xl font-bold font-tajawal mb-4">{title}</h3>
        {children}
      </div>
    </Card>
  )
}
