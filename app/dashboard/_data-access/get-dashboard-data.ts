export interface DashboardData {
  userId: string;
  userName: string;
  email: string;
  createdAt: Date;
  stats: {
    tasksCompleted: number;
    projectsActive: number;
    teamMembers: number;
  };
}

const DEFAULT_USER = {
  userId: "usr_123",
  userName: "User",
  email: "user@example.com",
  createdAt: new Date("2024-01-15"),
};

export async function getDashboardData(): Promise<DashboardData> {
  // In production, fetch from authenticated session or database
  // For demo purposes, return default user data
  return {
    ...DEFAULT_USER,
    stats: {
      tasksCompleted: 24,
      projectsActive: 3,
      teamMembers: 5,
    },
  };
}
