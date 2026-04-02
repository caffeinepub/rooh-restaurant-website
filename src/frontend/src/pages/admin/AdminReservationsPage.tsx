import AdminLayout from "@/components/admin/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAllReservations } from "@/hooks/useQueries";

export default function AdminReservationsPage() {
  const { data: reservations, isLoading } = useAllReservations();
  const headers = [
    "ID",
    "Name",
    "Email",
    "Phone",
    "Date",
    "Time",
    "Guests",
    "Special Requests",
    "Submitted",
  ];

  return (
    <AdminLayout title="Reservations">
      <div className="mb-8">
        <h1
          className="font-display font-bold text-2xl uppercase tracking-wide"
          style={{ color: "#C9A84C" }}
        >
          Reservations
        </h1>
        <p className="text-white/50 text-sm mt-1">
          {reservations?.length ?? 0} total reservations
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.loading_state">
          {["a", "b", "c", "d", "e"].map((id) => (
            <Skeleton key={id} className="h-14 bg-white/10" />
          ))}
        </div>
      ) : !reservations || reservations.length === 0 ? (
        <div
          className="text-center py-16 border border-white/10"
          data-ocid="admin.empty_state"
        >
          <p className="text-white/40">No reservations yet.</p>
        </div>
      ) : (
        <div
          className="border border-white/10 overflow-x-auto"
          data-ocid="admin.table"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                {headers.map((h) => (
                  <TableHead
                    key={h}
                    className="text-white/50 text-xs uppercase tracking-widest whitespace-nowrap"
                  >
                    {h}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {reservations.map((r, i) => (
                <TableRow
                  key={r.id.toString()}
                  className="border-white/10 hover:bg-white/5"
                  data-ocid={`admin.row.${i + 1}`}
                >
                  <TableCell className="text-white/50 text-xs font-mono">
                    {r.id.toString()}
                  </TableCell>
                  <TableCell className="text-white text-sm font-medium whitespace-nowrap">
                    {r.name}
                  </TableCell>
                  <TableCell className="text-white/60 text-sm">
                    {r.email}
                  </TableCell>
                  <TableCell className="text-white/60 text-sm whitespace-nowrap">
                    {r.phone}
                  </TableCell>
                  <TableCell className="text-white/70 text-sm whitespace-nowrap">
                    {r.date}
                  </TableCell>
                  <TableCell className="text-white/70 text-sm whitespace-nowrap">
                    {r.time}
                  </TableCell>
                  <TableCell
                    className="text-center"
                    style={{ color: "#C9A84C" }}
                  >
                    {r.numberOfGuests.toString()}
                  </TableCell>
                  <TableCell className="text-white/50 text-xs max-w-xs truncate">
                    {r.specialRequests || "—"}
                  </TableCell>
                  <TableCell className="text-white/40 text-xs whitespace-nowrap">
                    {new Date(
                      Number(r.createdAt) / 1_000_000,
                    ).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </AdminLayout>
  );
}
