import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const getTimeAgo = (date) => {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now - past) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds} sec ago`;
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
}

const formatActivityMessage = (item) => {
  const { action_type, action_by, message_id, old_value, new_value } = item;
  
  switch(action_type) {
    case 'assignment':
      if (!old_value) {
        return `${action_by} assigned message #${message_id} to ${new_value}`;
      }
      return `${action_by} reassigned message #${message_id} from ${old_value} to ${new_value}`;
      
    case 'status_change':
      if (new_value === 'resolved') {
        return `${action_by} resolved message #${message_id}`;
      }
      if (new_value === 'closed') {
        return `${action_by} closed message #${message_id}`;
      }
      return `${action_by} changed status of message #${message_id} to ${new_value}`;
      
    case 'priority_change':
      return `${action_by} changed priority of message #${message_id} to ${new_value}`;
      
    case 'reply':
      return `${action_by} replied to message #${message_id}`;
      
    case 'note':
      return `${action_by} added note to message #${message_id}`;
      
    default:
      return `${action_by} updated message #${message_id}`;
  }
}

const ActivityFeed = ({ activities, limit = 10 }) => {
  if (!activities || activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">No recent activity</p>
        </CardContent>
      </Card>
    );
  }

  const displayActivities = limit ? activities.slice(0, limit) : activities;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {displayActivities.map((item) => (
            <li key={item.id} className="text-sm text-gray-600">
              • {formatActivityMessage(item)} ({getTimeAgo(item.created_at)})
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default ActivityFeed;