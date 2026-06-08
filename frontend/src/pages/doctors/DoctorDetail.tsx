import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { getDoctor } from "@/api/doctors";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Clock, DollarSign, Stethoscope } from "lucide-react";

export default function DoctorDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["doctor", id],
    queryFn: () => getDoctor(Number(id)).then((r) => r.data),
    enabled: !!id,
  });

  if (isLoading)
    return <p className="p-8 text-center text-gray-500">Loading...</p>;
  if (isError || !data)
    return <p className="p-8 text-center text-red-500">Doctor not found.</p>;

  const { data: doctor, availabilities } = data;

  const dayOrder = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];
  const sorted = [...availabilities].sort(
    (a, b) => dayOrder.indexOf(a.day_of_week) - dayOrder.indexOf(b.day_of_week),
  );

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{doctor.name}</CardTitle>
              {doctor.specialization && (
                <Badge className="mt-2 flex items-center gap-1 w-fit">
                  <Stethoscope className="size-3 " />
                  {doctor.specialization}
                </Badge>
              )}
            </div>
            {doctor.consultation_fee && (
              <div className="text-right">
                <p className="text-sm text-gray-500">Consultation Fee</p>
                <p className="text-xl font-bold text-green-600 flex items-center">
                  <DollarSign className="h-5 w-5" />
                  RM {doctor.consultation_fee}
                </p>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {doctor.bio && (
            <div>
              <h3 className="mb-2 font-semibold">About</h3>
              <p className="text-gray-600">{doctor.bio}</p>
            </div>
          )}

          <Separator />

          <div>
            <h3 className="mb-3 font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Available Hours
            </h3>
            {sorted.length === 0 ? (
              <p className="text-sm text-gray-500">No availability set yet.</p>
            ) : (
              <div className="space-y-2">
                {sorted.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex justify-between rounded-lg bg-gray-50 px-4 py-2 text-sm"
                  >
                    <span className="font-medium capitalize">
                      {slot.day_of_week}
                    </span>
                    <span className="text-gray-600">
                      {slot.start_time} — {slot.end_time}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {user?.role === "patient" ? (
            <Button
              className="w-full"
              onClick={() => navigate(`/book/${doctor.id}`)}
            >
              Book Appointment
            </Button>
          ) : !user ? (
            <Button className="w-full" onClick={() => navigate("/login")}>
              Login to Book
            </Button>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
