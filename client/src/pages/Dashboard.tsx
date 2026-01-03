import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  UserPlus, 
  CalendarCheck, 
  AlertCircle, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

const attendanceData = [
  { name: "Mon", present: 4200, absent: 300 },
  { name: "Tue", present: 4350, absent: 150 },
  { name: "Wed", present: 4100, absent: 400 },
  { name: "Thu", present: 4400, absent: 100 },
  { name: "Fri", present: 4300, absent: 200 },
];

const departmentData = [
  { name: "Sanitation", employees: 2500 },
  { name: "Health", employees: 1200 },
  { name: "Education", employees: 800 },
  { name: "Engineering", employees: 600 },
  { name: "Admin", employees: 300 },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="flex items-center justify-between space-y-2 mb-8">
        <div>
          <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground">Dashboard</h2>
          <p className="text-muted-foreground">Overview of MCD Human Resources status.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">Download Report</Button>
          <Button>New Recruitment</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5,432</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-emerald-600 flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> +2.1%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Today</CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-emerald-600 flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> +1.2%
              </span>
              vs yesterday
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Grievances</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-rose-600 flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> +4
              </span>
              new today
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Positions</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-muted-foreground flex items-center mr-1">
                Across 12 departments
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
            <CardDescription>Weekly attendance trends across all zones.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={attendanceData}>
                <XAxis 
                  dataKey="name" 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`} 
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Legend />
                <Bar dataKey="present" name="Present" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>Employee count by department.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {departmentData.map((dept) => (
                <div key={dept.name} className="flex items-center">
                  <div className="w-32 text-sm font-medium text-muted-foreground">{dept.name}</div>
                  <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full" 
                      style={{ width: `${(dept.employees / 2500) * 100}%` }} 
                    />
                  </div>
                  <div className="w-12 text-right text-sm font-bold ml-2">{dept.employees}</div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t">
              <h4 className="text-sm font-medium mb-4">Recent Alerts</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 mt-2 rounded-full bg-rose-500 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Payroll Processing Delayed</p>
                    <p className="text-xs text-muted-foreground">Sanitation Dept - Zone 4</p>
                  </div>
                  <span className="ml-auto text-xs text-muted-foreground">2h ago</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 mt-2 rounded-full bg-amber-500 shrink-0" />
                  <div>
                    <p className="text-sm font-medium">High Absenteeism Alert</p>
                    <p className="text-xs text-muted-foreground">Engineering Dept - Civil Lines</p>
                  </div>
                  <span className="ml-auto text-xs text-muted-foreground">5h ago</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
