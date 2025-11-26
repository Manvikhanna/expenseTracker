// import React, { createContext, useState } from "react";

// export const UserContext = createContext();

// const UserProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   // Function to update user data
//   const updateUser = (userData) => {
//     setUser(userData);
//   };

//   // Function to clear user data (e.g., on logout)
//   const clearUser = () => {
//     setUser(null);
//   };

//   return (
//     <UserContext.Provider
//       value={{
//         user,
//         updateUser,
//         clearUser,
//       }}
//     >
//       {children}
//     </UserContext.Provider>
//   );
// };

// export default UserProvider;

import React, { createContext, useState, useEffect } from "react";

// Context creation
export const UserContext = createContext();

const UserProvider = ({ children }) => {
  // Directly set a mock user
  const [user, setUser] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    role: "Admin", // Add more fields as per your requirement
  });

  // Function to update user data (optional for later)
  const updateUser = (userData) => {
    setUser(userData);
  };

  // Function to clear user data (optional for logout)
  const clearUser = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, updateUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
