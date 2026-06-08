import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAppointments, updateAppointmentStatus } from "@/api/appointments";
import { type Appointment, type AppointmentStatus } from "@/types/appointment";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statusColors: Record<AppointmentStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
};

export default function MyAppointments() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["my-appointments"],
    queryFn: () => getAppointments().then((r) => r.data),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: number) => updateAppointmentStatus(id, "cancelled"),
    onSuccess: () => {
      // Refresh the appointments list after cancelling
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
    },
  });

  if (isLoading)
    return (
      <p className="p-8 text-center text-gray-500">Loading appointments...</p>
    );

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>My Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          {data?.data.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              You have no appointments yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data.map((appt: Appointment) => (
                  <TableRow key={appt.id}>
                    <TableCell>
                      <p className="font-medium">{appt.doctor.name}</p>
                      <p className="text-xs text-gray-500">
                        {appt.doctor.specialization}
                      </p>
                    </TableCell>
                    <TableCell>{appt.appointment_date}</TableCell>
                    <TableCell>
                      {appt.start_time} — {appt.end_time}
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[appt.status]}>
                        {appt.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {appt.status === "pending" && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => cancelMutation.mutate(appt.id)}
                          disabled={cancelMutation.isPending}
                        >
                          Cancel
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
