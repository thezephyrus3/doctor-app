import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getDoctor } from "@/api/doctors";
import { bookAppointment } from "@/api/appointments";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BookAppointment() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    appointment_date: "",
    start_time: "",
    end_time: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: doctorData } = useQuery({
    queryKey: ["doctor", id],
    queryFn: () => getDoctor(Number(id)).then((r) => r.data),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: () =>
      bookAppointment({
        doctor_id: Number(id),
        ...form,
      }),
    onSuccess: () => {
      navigate("/my-appointments");
    },
    onError: (err: any) => {
      if (err.response?.data?.errors) {
        const laravelErrors: Record<string, string> = {};
        Object.entries(err.response.data.errors).forEach(([key, val]) => {
          laravelErrors[key] = (val as string[])[0];
        });
        setErrors(laravelErrors);
      }
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="mx-auto max-w-lg px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Book Appointment</CardTitle>
          {doctorData && (
            <p className="text-sm text-gray-500">
              with {doctorData.data.name} — {doctorData.data.specialization}
            </p>
          )}
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mutation.mutate();
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="appointment_date">Date</Label>
              <Input
                id="appointment_date"
                name="appointment_date"
                type="date"
                value={form.appointment_date}
                onChange={handleChange}
                required
              />
              {errors.appointment_date && (
                <p className="text-xs text-red-500">
                  {errors.appointment_date}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_time">Start Time</Label>
                <Input
                  id="start_time"
                  name="start_time"
                  type="time"
                  value={form.start_time}
                  onChange={handleChange}
                  required
                />
                {errors.start_time && (
                  <p className="text-xs text-red-500">{errors.start_time}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="end_time">End Time</Label>
                <Input
                  id="end_time"
                  name="end_time"
                  type="time"
                  value={form.end_time}
                  onChange={handleChange}
                  required
                />
                {errors.end_time && (
                  <p className="text-xs text-red-500">{errors.end_time}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Describe your symptoms or reason for visit..."
                value={form.notes}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Booking..." : "Confirm Booking"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
