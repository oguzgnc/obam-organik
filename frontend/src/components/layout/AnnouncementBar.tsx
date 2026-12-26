import { announcement } from '../../data/site'

export function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <p>{announcement}</p>
    </div>
  )
}
