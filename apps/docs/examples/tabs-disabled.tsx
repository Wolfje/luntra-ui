import { Tabs, TabsContent, TabsList, TabsTrigger } from '@wolfje/luntra-ui'

const TabsDisabled = () => (
  <Tabs defaultValue="members" className="w-full max-w-md">
    <TabsList aria-label="Team">
      <TabsTrigger value="members">Members</TabsTrigger>
      <TabsTrigger value="billing" disabled>
        Billing
      </TabsTrigger>
    </TabsList>
    <TabsContent value="members">Four people are in this team.</TabsContent>
    <TabsContent value="billing">Your plan renews in March.</TabsContent>
  </Tabs>
)

export default TabsDisabled
