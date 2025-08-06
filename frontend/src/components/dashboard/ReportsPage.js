import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { mockFundingData, mockCategoryData } from '../../mock';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  DollarSign 
} from 'lucide-react';

const ReportsPage = () => {
  const maxFunding = Math.max(...mockFundingData.map(item => item.amount));
  const maxCategoryAmount = Math.max(...mockCategoryData.map(item => item.amount));

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground">
          Track funding trends, category performance, and platform insights
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Funding Over Time Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Funding Over Time</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Monthly Funding Raised</span>
                <span>2024</span>
              </div>
              
              <div className="space-y-3">
                {mockFundingData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.month}</span>
                      <span className="text-muted-foreground">
                        ${(item.amount / 1000).toFixed(0)}k
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ 
                          width: `${(item.amount / maxFunding) * 100}%`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Raised</span>
                  <span className="font-semibold">
                    ${(mockFundingData.reduce((sum, item) => sum + item.amount, 0) / 1000000).toFixed(1)}M
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Performance Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart className="h-5 w-5" />
              <span>Top Categories</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm text-muted-foreground">
                <span>Funding by Category</span>
                <span>All Time</span>
              </div>
              
              <div className="space-y-3">
                {mockCategoryData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.category}</span>
                      <div className="text-right">
                        <div className="text-muted-foreground">
                          ${(item.amount / 1000).toFixed(0)}k
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.projects} projects
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-primary/80 h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ 
                          width: `${(item.amount / maxCategoryAmount) * 100}%`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Projects</span>
                  <span className="font-semibold">
                    {mockCategoryData.reduce((sum, item) => sum + item.projects, 0)}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Rate Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Project Success Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-green-600">72%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-primary">89</div>
                  <div className="text-sm text-muted-foreground">Avg Days to Fund</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Successful Projects</span>
                    <span className="text-green-600 font-medium">112</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: '72%' }} />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Failed Projects</span>
                    <span className="text-red-500 font-medium">44</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full transition-all duration-500" style={{ width: '28%' }} />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Platform Revenue */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Platform Revenue</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">$62,500</div>
                <div className="text-sm text-muted-foreground">Total Platform Fees (5%)</div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">This Month</span>
                  <span className="font-medium">$16,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Last Month</span>
                  <span className="font-medium">$14,250</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Growth</span>
                  <span className="font-medium text-green-600">+12.3%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;