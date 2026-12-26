import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("blog_users");
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("blog_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  const signUp = ({ name, username, email, password }) => {
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (emailExists) {
      return { success: false, field: "email", message: "Email is already taken" };
    }

    const usernameExists = users.some(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (usernameExists) {
      return { success: false, field: "username", message: "Username is already taken" };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      avatar: "",
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("blog_users", JSON.stringify(updatedUsers));
    return { success: true, user: newUser };
  };

  const login = ({ email, password }) => {
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Account not found. Please check your email or sign up.",
      };
    }

    if (foundUser.password !== password) {
      return {
        success: false,
        message: "Your password is incorrect or this email doesn't exist.",
      };
    }

    setCurrentUser(foundUser);
    localStorage.setItem("blog_current_user", JSON.stringify(foundUser));
    return { success: true, user: foundUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("blog_current_user");
  };

  // อัปเดตข้อมูลโปรไฟล์ (Name, Username, Avatar)
  const updateProfile = ({ name, username, avatar }) => {
    if (!currentUser) return { success: false, message: "Not logged in" };

    const usernameExists = users.some(
      (u) =>
        u.id !== currentUser.id &&
        u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (usernameExists) {
      return { success: false, message: "Username is already taken" };
    }

    const updatedUser = {
      ...currentUser,
      name: name.trim(),
      username: username.trim(),
      avatar: avatar ?? currentUser.avatar,
    };

    const updatedUsers = users.map((u) =>
      u.id === currentUser.id ? updatedUser : u
    );

    setUsers(updatedUsers);
    setCurrentUser(updatedUser);
    localStorage.setItem("blog_users", JSON.stringify(updatedUsers));
    localStorage.setItem("blog_current_user", JSON.stringify(updatedUser));
    return { success: true, user: updatedUser };
  };

  // เปลี่ยนรหัสผ่าน (เช็กรหัสผ่านเดิมก่อนอัปเดต)
  const changePassword = ({ currentPassword, newPassword }) => {
    if (!currentUser) return { success: false, message: "Not logged in" };

    if (currentUser.password !== currentPassword) {
      return { success: false, message: "Current password is incorrect" };
    }

    const updatedUser = {
      ...currentUser,
      password: newPassword,
    };

    const updatedUsers = users.map((u) =>
      u.id === currentUser.id ? updatedUser : u
    );

    setUsers(updatedUsers);
    setCurrentUser(updatedUser);
    localStorage.setItem("blog_users", JSON.stringify(updatedUsers));
    localStorage.setItem("blog_current_user", JSON.stringify(updatedUser));
    return { success: true };
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, signUp, login, logout, updateProfile, changePassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
