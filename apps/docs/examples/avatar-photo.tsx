import { Avatar } from '@wolfje/luntra-ui'

// A small drawing in place of a photo.
const photo =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"%3E%3Cpath fill="%2399b8f5" d="M0 0h8v8H0z"/%3E%3Cg fill="%23133787"%3E%3Ccircle cx="4" cy="3.2" r="1.5"/%3E%3Cellipse cx="4" cy="7.4" rx="2.6" ry="2.2"/%3E%3C/g%3E%3C/svg%3E'

const AvatarPhotoExample = () => (
  <div className="flex items-center gap-3">
    <Avatar name="Ada Moss" src={photo} />
    <Avatar name="Jonas Kerr" src="/no-photo.jpg" />
  </div>
)

export default AvatarPhotoExample
