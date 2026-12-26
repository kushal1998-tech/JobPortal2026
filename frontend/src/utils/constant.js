const BASE_URL = window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://jobportal2026.onrender.com";

const Api_User_End_Point = `${BASE_URL}/userApi`;
const Api_Job_End_Point = `${BASE_URL}/jobApi`;
const Api_Application_End_Point = `${BASE_URL}/applicationApi`;
const Company_Api_End_Point = `${BASE_URL}/companyApi`;

export {
    Api_User_End_Point,
    Api_Job_End_Point,
    Api_Application_End_Point,
    Company_Api_End_Point
};




        