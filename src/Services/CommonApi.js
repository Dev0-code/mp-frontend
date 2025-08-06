
// Axios 
// =====
// Json content is defaultly converted

// import axios from 'axios'

// const commonApi = async(reqMethod,reqUrl,reqBody) => {
//     const reqConfig = {
//         url:reqUrl,
//         method:reqMethod,
//         header:{'Content-Type' : 'application/json'},
//         data:reqBody
//     }
//     return await axios(reqConfig)
//     .then((res)=>res)
//     .catch(err =>{
//         return err
//     })
// }

// export default commonApi;

import axios from 'axios';

const commonApi = async (reqMethod, reqUrl, reqBody) => {
  const reqConfig = {
    url: reqUrl,
    method: reqMethod,
    headers: { 'Content-Type': 'application/json' }, // ✅ fixed 'headers'
    data: reqBody,
  };

  return await axios(reqConfig)
    .then((res) => res)
    .catch((err) => err);
};

export default commonApi;
