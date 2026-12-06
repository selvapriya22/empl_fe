import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Find = () => {
  const [eData, setEData] = useState([]);
  const [dummyData, setDummyData] = useState([]);

  useEffect(() => {
    getData();
  },[]);

  const getData = async () => {
    try {
      let apiResponse = await axios.get("https://empl-be.onrender.com/employeeDatas");
      if (apiResponse.status == 200) {
        setEData(apiResponse.data);
        setDummyData(apiResponse.data);
      } else {
        toast.error("API call failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  const onSearch=(value)=>{
    let filteredData=dummyData.filter((eachData)=>
    eachData.employeeName.toLowerCase().includes(value.toLowerCase())
    )
    setEData(filteredData)
  }

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-sky-100 via-sky-300 to-sky-500 text-blue-900">
        <div className="text-2xl text-center pt-10">
          <label htmlFor="">Search employee: </label>
          <input onChange={(e)=>onSearch(e.target.value)}  className="border border-blue-900 " type="text" />
        </div>

        <div className="grid grid-cols-3 gap-5 text-2xl mt-10">
            {
                eData.map((eachData,index)=>(
                    <div key={index} className="bg-white/50 border-white rounded-2xl p-3 m-10">
                        <h1>Employee Name: {eachData.employeeName}</h1>
                        <h1>Employee Salary: {eachData.employeeSalary}</h1>
                        <h1>Employee Id: {eachData.employeeId}</h1>
                        <h1>Employee Designation: {eachData.employeeDesignation}</h1>
             </div>
                ))
            }
        </div>
      </div>
    </>
  );
};

export default Find;
