import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { useState } from "react";
import { useUsersAdminService } from "../../../services/usersAdminService";

const EditUserDialog = ({ user, onClose, onSaved }) => {
  const { updateUser } = useUsersAdminService();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);

  const handleSave = async () => {
    await updateUser({
      userId: user.id,
      fullName,
      email,
    });

    onSaved();
    onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth>
      <DialogTitle> edit user Info</DialogTitle>

      <DialogContent>
        <TextField
          label=" full name"
          fullWidth
          margin="normal"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <TextField
          label="email "
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditUserDialog;
