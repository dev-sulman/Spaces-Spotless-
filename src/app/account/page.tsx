import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const mockBookings = [
    { id: 'BK001', service: 'Residential Deep Clean', date: '2024-08-15', status: 'Upcoming', amount: '$250.00' },
    { id: 'BK002', service: 'Commercial Office Cleaning', date: '2024-07-20', status: 'Completed', amount: '$450.00' },
    { id: 'BK003', service: 'Residential Standard Clean', date: '2024-07-10', status: 'Completed', amount: '$120.00' },
    { id: 'BK004', service: 'Move-out Cleaning', date: '2024-06-25', status: 'Cancelled', amount: '$300.00' },
]

export default function AccountPage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-headline">My Account</h1>
                <p className="text-muted-foreground">Manage your bookings and view your history.</p>
            </div>

            <div className="grid gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Bookings</CardTitle>
                        <CardDescription>Here are your scheduled cleaning services.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Booking ID</TableHead>
                                    <TableHead>Service</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mockBookings.filter(b => b.status === 'Upcoming').map(booking => (
                                    <TableRow key={booking.id}>
                                        <TableCell className="font-medium">{booking.id}</TableCell>
                                        <TableCell>{booking.service}</TableCell>
                                        <TableCell>{booking.date}</TableCell>
                                        <TableCell>{booking.amount}</TableCell>
                                        <TableCell>
                                            <Button variant="outline" size="sm">Manage</Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {mockBookings.filter(b => b.status === 'Upcoming').length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan={5} className="text-center h-24">No upcoming bookings.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Booking History</CardTitle>
                        <CardDescription>View your past cleaning services.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Booking ID</TableHead>
                                    <TableHead>Service</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mockBookings.filter(b => b.status !== 'Upcoming').map(booking => (
                                    <TableRow key={booking.id}>
                                        <TableCell className="font-medium">{booking.id}</TableCell>
                                        <TableCell>{booking.service}</TableCell>
                                        <TableCell>{booking.date}</TableCell>
                                        <TableCell>
                                            <Badge variant={booking.status === 'Completed' ? 'default' : 'destructive'}>
                                                {booking.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{booking.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
