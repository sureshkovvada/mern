import { useState } from "react";
import { TextField } from "@mui/material";

function RegistrationForm() {
  const [fullName, setFullName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!fullName) {
      alert("Please fill in all required fields");
      return;
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {" "}
        {/* Added onSubmit to the form */}
        <TextField
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="E-mail"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="phone no"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="Adress"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default RegistrationForm;
