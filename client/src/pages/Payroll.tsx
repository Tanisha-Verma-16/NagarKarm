import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Download, IndianRupee, Printer, Send } from "lucide-react";

const recentPayouts = [
  { id: "PAY-OCT-001", employee: "Rahul Gupta", dept: "Engineering", amount: "₹65,000", date: "31 Oct 2023", status: "Processed" },
  { id: "PAY-OCT-002", employee: "Sneha Patel", dept: "Health", amount: "₹42,000", date: "31 Oct 2023", status: "Processed" },
  { id: "PAY-OCT-003", employee: "Amit Singh", dept: "Sanitation", amount: "₹28,500", date: "30 Oct 2023", status: "Processed" },
  { id: "PAY-OCT-004", employee: "Zara Khan", dept: "Admin", amount: "₹55,000", date: "30 Oct 2023", status: "Pending" },
  { id: "PAY-OCT-005", employee: "Vikramjeet", dept: "Education", amount: "₹38,000", date: "Pending", status: "Hold" },
];

export default function Payroll() {
  return (
    <DashboardLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground">Payroll Management</h2>
            <p className="text-muted-foreground">Manage salary processing, deductions, and payslips.</p>
          </div>
          <Button>
            <Send className="h-4 w-4 mr-2" />
            Process November Payroll
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Disbursed (Oct)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">₹12.4 Cr</div>
              <p className="text-xs text-muted-foreground mt-1">
                +4% from September
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payouts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">₹45.2 L</div>
              <p className="text-xs text-muted-foreground mt-1 text-amber-600">
                124 Employees Pending
              </p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Pay Date</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">30 Nov</div>
              <p className="text-xs text-muted-foreground mt-1">
                24 days remaining
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          <Card className="md:col-span-8">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Salary disbursements for October 2023.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ref ID</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentPayouts.map((payout) => (
                    <TableRow key={payout.id}>
                      <TableCell className="font-mono text-xs text-muted-foreground">{payout.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{payout.employee}</div>
                          <div className="text-xs text-muted-foreground">{payout.dept}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-bold">{payout.amount}</TableCell>
                      <TableCell>{payout.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          payout.status === 'Processed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          payout.status === 'Pending' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          'bg-amber-50 text-amber-700 border-amber-200'
                        }>
                          {payout.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                           <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="md:col-span-4">
            <CardHeader>
              <CardTitle>Processing Status</CardTitle>
              <CardDescription>Department-wise payroll completion.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Sanitation</span>
                  <span className="text-muted-foreground">100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Engineering</span>
                  <span className="text-muted-foreground">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Health</span>
                  <span className="text-muted-foreground">92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Education</span>
                  <span className="text-muted-foreground">45%</span>
                </div>
                <Progress value={45} className="h-2 bg-secondary" indicatorClassName="bg-amber-500" />
                <p className="text-xs text-amber-600 mt-1">
                  Delay: Budget approval pending for contract staff.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t space-y-3">
                 <Button variant="outline" className="w-full justify-start">
                   <Printer className="h-4 w-4 mr-2" /> Print Summary Report
                 </Button>
                 <Button variant="outline" className="w-full justify-start">
                   <IndianRupee className="h-4 w-4 mr-2" /> View Tax Deductions
                 </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
