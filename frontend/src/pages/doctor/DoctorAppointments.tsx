import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAppointments, updateAppointmentStatus } from "@/api/appointments";
import { type Appointment, type AppointmentStatus } from "@/types/appointment";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const statusColors: Record<AppointmentStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
};

export default function DoctorAppointments() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["doctor-appointments"],
    queryFn: () => getAppointments().then((r) => r.data),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: AppointmentStatus }) =>
      updateAppointmentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-appointments"] });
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
          <CardTitle>Patient Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          {data?.data.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              No appointments yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data.map((appt: Appointment) => (
                  <TableRow key={appt.id}>
                    <TableCell className="font-medium">
                      {appt.patient.name}
                    </TableCell>
                    <TableCell>{appt.appointment_date}</TableCell>
                    <TableCell>
                      {appt.start_time} — {appt.end_time}
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-gray-500">
                      {appt.notes ?? "—"}
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[appt.status]}>
                        {appt.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {appt.status === "pending" && (
                          <Button
                            size="sm"
                            onClick={() =>
                              statusMutation.mutate({
                                id: appt.id,
                                status: "confirmed",
                              })
                            }
                            disabled={statusMutation.isPending}
                          >
                            Confirm
                          </Button>
                        )}
                        {appt.status === "confirmed" && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() =>
                              statusMutation.mutate({
                                id: appt.id,
                                status: "completed",
                              })
                            }
                            disabled={statusMutation.isPending}
                          >
                            Complete
                          </Button>
                        )}
                      </div>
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
