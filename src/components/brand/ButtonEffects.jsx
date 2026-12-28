import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/* The two button hovers used across the site (styles: "button hovers" in index.css).
   InkFill   main buttons: the arrow sits in a circle that grows until ink fills the button. Parent: "btn-ink".
   RollLabel small buttons and text links: the words roll up while a new arrow follows the old one. Parent: "btn-roll".
   `up` sends the arrow up and to the right, for links that open another site. */

function Swap({ icon: Icon = ArrowRight, up }) {
  return <span aria-hidden="true" className={cn('btn-swap', up && 'btn-swap-up')}><Icon /><Icon /></span>
}

export function InkFill({ children, icon, up }) {
  return <><span className="btn-label">{children}</span><span className="btn-dot"><Swap icon={icon} up={up} /></span></>
}

export function RollLabel({ children, icon, up, line }) {
  return <><span className={cn('btn-words', line && 'btn-words-line')}><span>{children}</span><span aria-hidden="true">{children}</span></span><Swap icon={icon} up={up} /></>
}
