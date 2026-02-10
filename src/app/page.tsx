import {Button} from "@/components/ui/button"

export default function Home() {
  return(<>
  <div className="flex gap-8">

  <Button  size="sm">Primary</Button>
  <Button variant="outline" size="sm">Outline</Button>
  <Button variant="secondary" size="sm">Secondary</Button>
  <Button variant="destructive" size="sm">Destructive</Button>
  <Button variant="ghost" size="sm">Ghost</Button>
  <Button variant="muted" size="sm">Muted</Button>
  <Button variant="teritary" size="sm">Teritary</Button>

  
  </div>
  </>
  )
}
