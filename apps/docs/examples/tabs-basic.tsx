import { Tabs, TabsContent, TabsList, TabsTrigger } from '@wolfje/luntra-ui'

export default function TabsBasic() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Four people are working on this project.</TabsContent>
      <TabsContent value="activity">Ada published version 12 yesterday.</TabsContent>
      <TabsContent value="settings">Rename, transfer or delete the project.</TabsContent>
    </Tabs>
  )
}
