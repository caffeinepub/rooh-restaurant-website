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
import { useAllContactMessages } from "@/hooks/useQueries";

export default function AdminMessagesPage() {
  const { data: messages, isLoading } = useAllContactMessages();
  const headers = ["Name", "Email", "Subject", "Message", "Received"];

  return (
    <AdminLayout title="Contact Messages">
      <div className="mb-8">
        <h1
          className="font-display font-bold text-2xl uppercase tracking-wide"
          style={{ color: "#C9A84C" }}
        >
          Contact Messages
        </h1>
        <p className="text-white/50 text-sm mt-1">
          {messages?.length ?? 0} total messages
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="admin.loading_state">
          {["a", "b", "c", "d", "e"].map((id) => (
            <Skeleton key={id} className="h-14 bg-white/10" />
          ))}
        </div>
      ) : !messages || messages.length === 0 ? (
        <div
          className="text-center py-16 border border-white/10"
          data-ocid="admin.empty_state"
        >
          <p className="text-white/40">No contact messages yet.</p>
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
              {messages.map((msg, i) => (
                <TableRow
                  key={msg.id.toString()}
                  className="border-white/10 hover:bg-white/5"
                  data-ocid={`admin.row.${i + 1}`}
                >
                  <TableCell className="text-white text-sm font-medium whitespace-nowrap">
                    {msg.name}
                  </TableCell>
                  <TableCell className="text-white/60 text-sm">
                    {msg.email}
                  </TableCell>
                  <TableCell
                    className="text-white/70 text-sm"
                    style={{ color: "#C9A84C" }}
                  >
                    {msg.subject}
                  </TableCell>
                  <TableCell className="text-white/50 text-xs max-w-sm">
                    <div className="line-clamp-2">{msg.message}</div>
                  </TableCell>
                  <TableCell className="text-white/40 text-xs whitespace-nowrap">
                    {new Date(
                      Number(msg.createdAt) / 1_000_000,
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
