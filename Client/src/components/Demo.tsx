import React, { useEffect, useState } from "react";
import axios from "axios";

type User = {
  id: number;
  name: string;
};

export default function Demo() {
  const [loading, setLoading] = useState<boolean>(true);
  const [users, setUsers] = useState<User[]>([]);

  // function lay du lieu tu server
  const getAllUser = async () => {
    setLoading(true);
    try {
      const response = await axios.get<User[]>("http://localhost:8080/users?name_like=a");
      setUsers(response.data); // cap nhat users tu server
    } catch (error) {
      console.error("Error khi fetch users:", error);
    } finally {
      // giai doan ket thuc, du thanh cong hay that bai
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    }
  };

  useEffect(() => {
    getAllUser();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Danh sach user</h2>
      {loading ? (
        <p>Dang tai du lieu...</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}


// import { useEffect, useState } from "react"
// import Loading from "./components/Loading"
// import axios from "axios";
// interface User{
//   id:number,
//   name:string,
//   email:string,
//   age:number
// }
// export default function App() {
//   const [loading, setLoading]= useState<boolean>(true);
//   const [users, setUsers]= useState<User[]>([]);
//   // function lấy dữ liệu từ server
//   async function getAllUser(){
//      let result:User[];
//       try {
//         const response= await axios.get("http://localhost:8080/users");
//         // setUsers([...response.data])
//         result = response.data;
//       } catch (error) {
        
//       }finally{
//         // hoàn thành quá trình
//         setTimeout(() => {
//           setLoading(false);
//           setUsers([...result])
//         }, 1500);
//       }
//    }
//    useEffect(()=>{
//      getAllUser();
//    },[])
//   return (
//     <div>
//       {loading? <Loading></Loading>:""}
//       <h1> HỌC API!</h1>
//       <ul>
//         {users.map((user:User, index:number)=>{
//           return <li key={index}>{user.name}</li>
//         })}
//       </ul>
//     </div>
//   )
// }