import { useMemo, useState, type ChangeEvent } from "react";
import { type Member, memberList, TICKET_STATUS, tickets, type Ticket, type TicketStatus } from "../data/tickets";
import { Box, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from "@mui/material";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
} from "@mui/material";

import StatusChip from "./StatusChip";
import AddIcon from '@mui/icons-material/Add';

interface column {
    label: string,
    width: string,
}

const columns: column[] = [
    {
        label: "Id",
        width: "5%",
    },
    {
        label: "Title",
        width: "35%",
    },
    {
        label: "Assigned To",
        width: "20%",
    },
    {
        label: "Status",
        width: "20%",
    },
    {
        label: "Date",
        width: "20%",
    },
]

const TicketBox = () => {
    const [ticketList, setTicketList] = useState(tickets);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const [openDialog, setOpenDialog] = useState(false);

    const [formData, setFormData] = useState<{
        title: string;
        member: Member | "";
        status: TicketStatus;
    }>({
        title: "",
        member: "",
        status: "Opened",
    });


    const handleChangePage = (_event: unknown, newPage: number) => {
        setPage(newPage);
    }

    const handleChangeRowsPerPage = (event: ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }

    const visibleRows = useMemo(() => {
        const start = page * rowsPerPage;
        const end = start + rowsPerPage;
        return ticketList.slice(start, end);
    }, [ticketList, page, rowsPerPage]);

    const handleAddTicket = () => {
        if (!formData.title || !formData.member) return;

        const newTicket: Ticket = {
            id: ticketList.length + 1,
            title: formData.title,
            member: formData.member as Member, 
            status: formData.status,
            date: new Date().toDateString(),
        };

        setTicketList(prev => [newTicket, ...prev]); 

        setOpenDialog(false);
        setFormData({ title: "", member: "", status: "Opened" });
    };


    return (
        <Box sx={{ flex: 1 }}>
            <Paper elevation={0}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        mb: 1,
                        p: 2,
                    }}
                >
                    <Button variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setOpenDialog(true)}>
                        Add Ticket
                    </Button>
                    <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth>
                        <DialogTitle>Add New Ticket</DialogTitle>

                        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 2, p: 1 }}>

                            {/* Title */}
                            <TextField
                                label="Title"
                                value={formData.title}
                                onChange={(e) =>
                                    setFormData({ ...formData, title: e.target.value })
                                }
                                fullWidth
                            />

                            {/* Member dropdown */}
                            <TextField
                                select
                                label="Member"
                                value={formData.member}
                                onChange={(e) =>
                                    setFormData({ ...formData, member: e.target.value as Member})
                                }
                                fullWidth
                            >
                                {memberList.map((member) => (
                                    <MenuItem key={member} value={member}>
                                        {member}
                                    </MenuItem>
                                ))}
                            </TextField>

                            {/* Status dropdown */}
                            <TextField
                                select
                                label="Status"
                                value={formData.status}
                                onChange={(e) =>
                                    setFormData({ ...formData, status: e.target.value as TicketStatus })
                                }
                                fullWidth
                            >
                                {TICKET_STATUS.map((status) => (
                                    <MenuItem key={status} value={status}>
                                        {status}
                                    </MenuItem>
                                ))}
                            </TextField>

                        </DialogContent>

                        <DialogActions>
                            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                            <Button variant="contained" onClick={handleAddTicket}>
                                Add
                            </Button>
                        </DialogActions>
                    </Dialog>

                </Box>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                {columns.map((column, index) => (
                                    <TableCell key={index} style={{ width: column.width }}>
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {visibleRows.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell>{row.id}</TableCell>
                                    <TableCell>{row.title}</TableCell>
                                    <TableCell>{row.member}</TableCell>
                                    <TableCell><StatusChip status={row.status} /></TableCell>
                                    <TableCell>{row.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <TablePagination
                    rowsPerPageOptions={[5, 10]}
                    component="div"
                    count={ticketList.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>
        </Box>
    );
}

export default TicketBox;