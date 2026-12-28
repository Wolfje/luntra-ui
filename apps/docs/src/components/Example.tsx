import { Tabs, TabsContent, TabsList, TabsTrigger } from '@wolfje/luntra-ui'
import { Children, type ReactNode } from 'react'

interface ExampleProps {
  /** The file in `examples`. The MDX build fills in the running example, then its code. */
  name: string
  children?: ReactNode
}

/** A running example, with its code in a second tab. */
export const Example = ({ children }: ExampleProps) => {
  const [preview, code] = Children.toArray(children)
  return (
    <Tabs defaultValue="preview" className="mt-4">
      <TabsList aria-label="Example">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      {/* Stays on the page, so that the example keeps what the reader did in it. */}
      <TabsContent value="preview" keepMounted>
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-card border border-line p-8 max-md:p-5">
          {preview}
        </div>
      </TabsContent>
      <TabsContent value="code" className="pt-0">
        {code}
      </TabsContent>
    </Tabs>
  )
}
