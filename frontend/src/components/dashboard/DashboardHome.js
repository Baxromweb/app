import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { mockStats, mockProjects } from '../../mock';
import { 
  TrendingUp, 
  FolderOpen, 
  DollarSign, 
  Clock, 
  Users, 
  UserPlus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const DashboardHome = () => {
  const statsCards = [
    {
      title: 'Total Projects',
      value: mockStats.totalProjects.toLocaleString(),
      icon: FolderOpen,
      trend: '+12%',
      trendUp: true,
      description: 'from last month'
    },
    {
      title: 'Active Projects',
      value: mockStats.activeProjects.toLocaleString(),
      icon: TrendingUp,
      trend: '+8%',
      trendUp: true,
      description: 'currently running'
    },
    {
      title: 'Total Funds Raised',
      value: `$${(mockStats.totalFundsRaised / 1000000).toFixed(1)}M`,
      icon: DollarSign,
      trend: '+25%',
      trendUp: true,
      description: 'this quarter'
    },
    {
      title: 'Pending Approvals',
      value: mockStats.pendingApprovals.toLocaleString(),
      icon: Clock,
      trend: '-5%',
      trendUp: false,
      description: 'awaiting review'
    },
    {
      title: 'Total Users',
      value: mockStats.totalUsers.toLocaleString(),
      icon: Users,
      trend: '+18%',
      trendUp: true,
      description: 'registered users'
    },
    {
      title: 'New Users',
      value: mockStats.newUsersThisMonth.toLocaleString(),
      icon: UserPlus,
      trend: '+32%',
      trendUp: true,
      description: 'this month'
    }
  ];

  const recentProjects = mockProjects.slice(0, 5);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Monitor your platform's performance and key metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className={`flex items-center space-x-1 ${
                        stat.trendUp ? 'text-green-600' : 'text-red-500'
                      }`}>
                        {stat.trendUp ? (
                          <ArrowUpRight className="h-3 w-3" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3" />
                        )}
                        <span className="text-xs font-medium">{stat.trend}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {stat.description}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-muted rounded-full">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Projects */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-foreground">
            Recent Projects
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent transition-colors duration-200"
              >
                <div className="space-y-1">
                  <h3 className="font-medium text-foreground">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">by {project.creator}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">
                      ${project.currentRaised.toLocaleString()} / ${project.fundingGoal.toLocaleString()}
                    </span>
                    <Badge
                      variant={
                        project.status === 'Approved' 
                          ? 'default' 
                          : project.status === 'Pending' 
                          ? 'secondary' 
                          : 'destructive'
                      }
                      className="text-xs"
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {Math.round((project.currentRaised / project.fundingGoal) * 100)}% funded
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {project.backers} backers
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardHome;