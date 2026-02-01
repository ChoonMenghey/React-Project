import { Chip } from "@mui/material";
import type { TicketStatus } from "../data/tickets";

interface StatusChipProps {
  status: TicketStatus;
}

const statusColorMap: Record<TicketStatus, {
  label: string;
  bg: string;
  color: string;
}> = {
  Opened: {
    label: "Open",
    bg: "#16a34a",        // green
    color: "#dcfce7",
  },
  Pending: {
    label: "Pending",
    bg: "#f59e0b",        // yellow-orange
    color: "#fffbeb",
  },
  Closed: {
    label: "Closed",
    bg: "#dc2626",        // red
    color: "#fee2e2",
  },
};

const StatusChip = ({status}: StatusChipProps) => {
    const styles = statusColorMap[status];
    return (
        <Chip
            label={styles.label}
            size="small"
            sx={{
                backgroundColor: styles.bg,
                color: styles.color,
                fontWeight:600,
                borderRadius: "8px",
            }}
            />
    );
}
 
export default StatusChip;