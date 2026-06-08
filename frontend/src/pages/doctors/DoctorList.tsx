import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getDoctors } from "@/api/doctors";
import { type Doctor } from "@/types/doctor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  DollarSign,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

export default function DoctorList() {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["doctors", page],
    queryFn: async () => {
      const response = await getDoctors(page);
      return response.data;
    },
  });

  console.log("Query data:", data);
  console.log("isLoading:", isLoading);
  console.log("isError:", isError);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-gray-500">Loading doctors...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-red-500">
          Failed to load doctors. Please try again.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-gray-500">No data available.</p>
      </div>
    );
  }

  // ← declared HERE after all early returns, before the main return
  const meta = data.meta;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl text-blue-500 font-bold">Our Doctors</h1>
        <p className="mt-1 text-gray-500">
          Browse and book appointments with our specialists
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.data.map((doctor: Doctor) => (
          <Card key={doctor.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{doctor.name}</CardTitle>
                  <div className="flex items-center">
                    {doctor.specialization && (
                      <Badge variant="secondary" className="mt-1">
                        <Stethoscope className="mr-1 h-3 w-3" />
                        {doctor.specialization}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {doctor.bio && (
                <p className="text-sm text-gray-600 line-clamp-2">
                  {doctor.bio}
                </p>
              )}
              {doctor.consultation_fee && (
                <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                  <DollarSign className="h-4 w-4" />
                  RM {doctor.consultation_fee} per visit
                </div>
              )}
              <Link to={`/doctors/${doctor.id}`}>
                <Button className="w-full" size="sm">
                  View & Book
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {meta && meta.last_page > 1 && (
        <div className="mt-8 flex flex-col items-center gap-3">
          {/* Page info */}
          <p className="text-sm text-gray-500">
            Showing {(page - 1) * meta.per_page + 1}–
            {Math.min(page * meta.per_page, meta.total)} of {meta.total} doctors
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            {/* Previous */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            {/* Page numbers */}
            {Array.from({ length: meta.last_page }, (_, i) => i + 1).map(
              (p) => (
                <Button
                  key={p}
                  variant={p === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPage(p)}
                  className="w-9"
                >
                  {p}
                </Button>
              ),
            )}

            {/* Next */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => p + 1)}
              disabled={page === meta.last_page}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
