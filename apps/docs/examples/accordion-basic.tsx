import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@wolfje/luntra-ui'

const AccordionBasicExample = () => (
  <Accordion defaultValue={['see']} className="w-full max-w-lg">
    <AccordionItem value="see">
      <AccordionTrigger level={2}>Who can see this project?</AccordionTrigger>
      <AccordionContent>Only people you invite. Change this in sharing settings.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="restore">
      <AccordionTrigger level={2}>Can I restore a deleted file?</AccordionTrigger>
      <AccordionContent>Yes, for 30 days after you delete it.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="export">
      <AccordionTrigger level={2}>Can I take my work with me?</AccordionTrigger>
      <AccordionContent>Yes. Every project has an Export button in its menu.</AccordionContent>
    </AccordionItem>
  </Accordion>
)

export default AccordionBasicExample
