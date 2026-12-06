import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";
import designationType from "../src/assets/designationType.json";

const Add = () => {
  const [employeeData, setEmployeeData] = useState({
    employeeName: "",
    employeeSalary: "",
    employeeId: "",
    employeeDesignation: "",
  });

  const onDesignationSelect = (designation) => {
    setSingleData({ ...singleData, employeeDesignation: designation });
  };

  const onAddClick = async () => {
    try {
      if (
        employeeData.employeeName == "" ||
        employeeData.employeeSalary == "" ||
        employeeData.employeeId == "" ||
        employeeData.employeeDesignation == ""
      ) {
        toast.error("Please fill the form");
      } else {
        let apiResponse = await axios.post(
          "https://empl-be.onrender.com/employeeDatas",
          employeeData,
        );

        if (apiResponse.status == 201) {
          toast.success("Data added successfully");
          setEmployeeData({
            employeeName: "",
            employeeSalary: "",
            employeeId: "",
            employeeDesignation: "",
          });
        } else {
          toast.error("API call failed, cannot addd data");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-sky-100 via-sky-300 to-sky-500 pt-30">
        <div className="text-2xl  border-2 border-white bg-white/10 rounded-2xl max-w-2xl mx-auto text-center  py-10 text-blue-800  ">
          <div className=" mb-10">
            <label htmlFor="">Employee Name: </label>
            <input
              value={employeeData.employeeName}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  employeeName: e.target.value,
                })
              }
              className="border border-blue-800 rounded-lg"
              type="text"
            />
          </div>
          <div className="mb-10">
            <label htmlFor="">Employee Salary: </label>
            <input
              value={employeeData.employeeSalary}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  employeeSalary: e.target.value,
                })
              }
              className="border border-blue-800 rounded-lg"
              type="text"
            />
          </div>
          <div className="mb-10">
            <label htmlFor="">Employee Id: </label>
            <input
              value={employeeData.employeeId}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  employeeId: e.target.value,
                })
              }
              className="border border-blue-800 rounded-lg"
              type="text"
            />
          </div>
          <div className="mb-10">
            <label htmlFor="">Employee Designation: </label>
            <select
              name=""
              id=""
              value={employeeData.employeeDesignation}
              onChange={(e) => onDesignationSelect(e.target.value)}
            >
              {designationType.designationTypes.map((eachData, index) => (
                <option value="eachData" key={index}>
                  {" "}
                  {eachData}{" "}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-10">
            <button
              onClick={onAddClick}
              className="border bg-linear-to-br from-sky-200 via-sky-300 to-sky-500 px-5 py-1 rounded-lg "
            >
              ADD
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Add;
