export const REVENUE_SERIES = [
  { label: 'Jan', value: 14200, target: 12000 },
  { label: 'Feb', value: 16800, target: 14000 },
  { label: 'Mar', value: 19500, target: 17000 },
  { label: 'Apr', value: 21300, target: 19000 },
  { label: 'May', value: 22900, target: 21000 },
  { label: 'Jun', value: 24580, target: 23000 },
  { label: 'Jul', value: 27100, target: 25000 },
  { label: 'Aug', value: 29800, target: 27000 },
  { label: 'Sep', value: 32400, target: 29000 },
  { label: 'Oct', value: 35100, target: 31000 },
  { label: 'Nov', value: 37900, target: 33000 },
  { label: 'Dec', value: 41200, target: 36000 },
];

export const DONUT_DATA = [
  { name: 'Direct Sales', percentage: 42, amount: '$18,420', color: '#f43f5e', bg: 'bg-rose-500', lightBg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
  { name: 'Organic Search', percentage: 28, amount: '$12,180', color: '#10b981', bg: 'bg-emerald-500', lightBg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
  { name: 'Partnerships', percentage: 18, amount: '$7,840', color: '#f59e0b', bg: 'bg-amber-500', lightBg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
  { name: 'Paid Campaigns', percentage: 12, amount: '$5,240', color: '#3b82f6', bg: 'bg-blue-500', lightBg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
];

export const TRANSACTIONS_DATA = [
  { id: 'TX-9481', customer: 'Acme Global Corp', category: 'Enterprise SaaS', status: 'Completed', date: 'Oct 18, 2026', amount: '$4,850.00', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
  { id: 'TX-9480', customer: 'Starlight Media', category: 'API Subscription', status: 'Completed', date: 'Oct 17, 2026', amount: '$1,290.00', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 'TX-9479', customer: 'Hyperion Labs', category: 'Cloud Infrastructure', status: 'In Review', date: 'Oct 17, 2026', amount: '$3,420.50', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: 'TX-9478', customer: 'Vortex Dynamics', category: 'Security Audit', status: 'Pending', date: 'Oct 16, 2026', amount: '$850.00', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { id: 'TX-9477', customer: 'Aura Logistics', category: 'Data Pipeline', status: 'Completed', date: 'Oct 15, 2026', amount: '$6,200.00', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { id: 'TX-9476', customer: 'Nexus Fintech', category: 'Enterprise SaaS', status: 'Completed', date: 'Oct 14, 2026', amount: '$9,400.00', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { id: 'TX-9475', customer: 'Solaria Energy', category: 'Consulting', status: 'In Review', date: 'Oct 13, 2026', amount: '$2,150.00', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
];

export const SPRINT_TASKS = [
  { id: 'TASK-101', title: 'Implement OAuth2 PKCE security flow', priority: 'High', stage: 'In Development', assignee: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop', status: 'Active', due: 'Oct 20' },
  { id: 'TASK-102', title: 'Optimize PostgreSQL indexed query plan', priority: 'High', stage: 'Code Review', assignee: 'David Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', status: 'In Review', due: 'Oct 21' },
  { id: 'TASK-103', title: 'Redesign Executive Analytics dashboard cards', priority: 'Medium', stage: 'QA Testing', assignee: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', status: 'Testing', due: 'Oct 22' },
  { id: 'TASK-104', title: 'Integrate Stripe Webhook error recovery', priority: 'Low', stage: 'Deployed', assignee: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', status: 'Done', due: 'Oct 18' },
  { id: 'TASK-105', title: 'Telemetry health check latency benchmark', priority: 'Medium', stage: 'Backlog', assignee: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', status: 'Pending', due: 'Oct 24' },
];

export const SPRINT_DAYS = [
  { day: 'Mon', date: '13', tasksCount: 12, completed: true },
  { day: 'Tue', date: '14', tasksCount: 15, completed: true },
  { day: 'Wed', date: '15', tasksCount: 18, completed: true },
  { day: 'Thu', date: '16', tasksCount: 14, completed: true },
  { day: 'Fri', date: '17', tasksCount: 22, completed: true, active: true },
  { day: 'Sat', date: '18', tasksCount: 6, completed: false },
  { day: 'Sun', date: '19', tasksCount: 4, completed: false },
];
