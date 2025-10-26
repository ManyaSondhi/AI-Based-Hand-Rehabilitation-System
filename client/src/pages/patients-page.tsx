import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PatientCard } from "@/components/patient-card";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardSkeleton } from "@/components/ui/loading-skeleton";
import { ErrorState } from "@/components/ui/error-state";
import type { Patient } from "@shared/schema";

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: patients = [], isLoading, error, refetch } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 space-y-8 p-6 md:p-8" data-testid="page-patients">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Patients
          </h1>
          <p className="text-muted-foreground">
            Manage your patient roster and therapy assignments
          </p>
        </div>
        <Button className="gap-2" data-testid="button-add-patient">
          <Plus className="h-4 w-4" />
          Add Patient
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search patients by name or email..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-patients"
        />
      </div>

      {error ? (
        <ErrorState
          title="Failed to load patients"
          message="We couldn't load your patient list. Please try again."
          onRetry={refetch}
        />
      ) : isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filteredPatients.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onViewDetails={() => console.log("View details:", patient.id)}
              onScheduleSession={() => console.log("Schedule session:", patient.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-2">No patients found</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            {searchQuery
              ? "Try adjusting your search criteria"
              : "Get started by adding your first patient"}
          </p>
        </div>
      )}
    </div>
  );
}
