import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@wolfje/luntra-ui'

const AccordionMultipleExample = () => (
  <Accordion multiple defaultValue={['delivery', 'returns']} className="w-full max-w-lg">
    <AccordionItem value="delivery">
      <AccordionTrigger level={2}>Delivery</AccordionTrigger>
      <AccordionContent>Within three working days.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger level={2}>Returns</AccordionTrigger>
      <AccordionContent>Free, within 30 days.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="repairs" disabled>
      <AccordionTrigger level={2}>Repairs</AccordionTrigger>
      <AccordionContent>Not for this product.</AccordionContent>
    </AccordionItem>
  </Accordion>
)

export default AccordionMultipleExample
