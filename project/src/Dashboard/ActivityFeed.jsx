import React from 'react';
import { ListGroup } from 'react-bootstrap';

const activities = [
  { id: 1, activity: 'Completed project "Website Redesign"' },
  { id: 2, activity: 'Received payment from Client B' },
  // Add more activities as needed
];

const ActivityFeed = () => (
  <div>
    <h4>Activity Feed</h4>
    <ListGroup>
      {activities.map(act => (
        <ListGroup.Item key={act.id}>{act.activity}</ListGroup.Item>
      ))}
    </ListGroup>
  </div>
);

export default ActivityFeed;
