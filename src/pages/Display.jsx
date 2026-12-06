import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import designationType from "../assets/designationType.json";

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

const Display = () => {
  const [empData, setEmpData] = useState([]);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [singleData, setSingleData] = useState({
    employeeName: "",
    employeeSalary: "",
    employeeId: "",
    employeeDesignation: "",
  });

  useEffect(() => {
    getData();
  }, []);

  const onDesignationSelect = (designation) => {
    setSingleData({ ...singleData, employeeDesignation: designation });
  };

  const getData = async () => {
    try {
      let apiResponse = await axios.get(
        "https://empl-be.onrender.com/employeeDatas",
      );
      if (apiResponse.status == 200) {
        setEmpData(apiResponse.data);
      } else {
        toast.error("API call failed, cannot get data");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://empl-be.onrender.com/employeeDatas/${id}`,
      );
      if (apiResponse.status == 200) {
        toast.success("Successfully deleted");
        getData();
      } else {
        toast.error("API call failed, cannot delete data");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  const getSingleData = async (id) => {
    try {
      let apiResponse = await axios(
        `https://empl-be.onrender.com/employeeDatas/${id}`,
      );
      if (apiResponse.status == 200) {
        setSingleData(apiResponse.data);
      } else {
        toast.error("API call failed, cannot fetch data");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  const onEditClick = async () => {
    try {
      let apiResponse = await axios.put(
        `https://empl-be.onrender.com/employeeDatas/${singleData.id}`,
        singleData,
      );
      if (apiResponse.status == 200) {
        toast.success("Successfully edited");
        setOpen(false);
        getData();
      } else {
        toast.error("API call failed, failed to edit");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  return (
    <>
      <div className=" min-h-screen bg-linear-to-br from-sky-100 via-sky-300 to-sky-500 py-10">
        <table className="border border-white rounded-2xl mx-auto border-separate">
          <thead className="text-lg bg-blue-300">
            <tr>
              <th className="px-15 py-5">Emp Name</th>
              <th className="px-15">Emp Salary</th>
              <th className="px-15">Emp Id</th>
              <th className="px-15">Emp Designation</th>
              <th className="px-15">Action</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {empData.map((eachData, index) => (
              <tr key={index}>
                <td>{eachData.employeeName}</td>
                <td>{eachData.employeeSalary}</td>
                <td>{eachData.employeeId}</td>
                <td>{eachData.employeeDesignation}</td>

                <td>
                  <div className="flex justify-evenly">
                    <button onClick={() => onDeleteClick(eachData.id)}>
                      DELETE
                    </button>
                    <button
                      onClick={() => {
                        getSingleData(eachData.id);
                        handleOpen();
                      }}
                    >
                      EDIT
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            bgcolor: "background.paper",
            border: "2px solid #000",
            boxShadow: 24,
            p: 4,
            overflow: "auto",
          }}
        >
          <Typography
            sx={{ textAlign: "center", my: 3 }}
            id="modal-modal-title"
            variant="h6"
            component="h2"
          >
            EDIT
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>Employee Name:</Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Employee Name"
              variant="outlined"
              value={singleData.employeeName}
              onChange={(e) =>
                setSingleData({ ...singleData, employeeName: e.target.value })
              }
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>Employee Salary:</Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Employee Salary"
              variant="outlined"
              value={singleData.employeeSalary}
              onChange={(e) =>
                setSingleData({ ...singleData, employeeSalary: e.target.value })
              }
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>Employee Id:</Typography>
            <TextField
              sx={{ width: "65%" }}
              label="Employee Id"
              variant="outlined"
              value={singleData.employeeId}
              onChange={(e) =>
                setSingleData({ ...singleData, employeeId: e.target.value })
              }
            />
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-evenly", mb: 5 }}>
            <Typography sx={{ mt: 2 }}>Employee Designation:</Typography>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Designation</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Designation"
                value={singleData.employeeDesignation}
                onChange={(e) => onDesignationSelect(e.target.value)}
              >
                {designationType.designationTypes.map((eachData, index) => (
                  <MenuItem value={eachData} key={index}>
                    {eachData}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Button
            onClick={onEditClick}
            style={{ paddingLeft: "250px", fontSize: 20 }}
          >
            EDIT
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default Display;
