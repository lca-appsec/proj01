import { getDashboardData } from "./_data-access/get-dashboard-data";
import { ProfileForm } from "./_components/profile-form";

export const metadata = {
  title: "Dashboard | FrontAITest",
  description: "User dashboard with profile management",
};

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50">
            Dashboard
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Welcome back, {data.userName}!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Tasks Completed
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-2">
                  {data.stats.tasksCompleted}
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Active Projects
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-2">
                  {data.stats.projectsActive}
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
                <p className="text-gray-600 text-sm dark:text-gray-400">
                  Team Members
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-2">
                  {data.stats.teamMembers}
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
                Recent Activity
              </h2>
              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <p>Member joined 2 days ago</p>
                <p>Project "Website Redesign" completed 5 days ago</p>
                <p>New task assigned to you</p>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-6">
              Update Profile
            </h2>
            <ProfileForm
              initialUserName={data.userName}
              initialEmail={data.email}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
