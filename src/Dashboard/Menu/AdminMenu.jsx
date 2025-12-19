import React from "react";
import MenuItem from "./MenuItem";

const AdminMenu = () => {
  return (
    <>
      <MenuItem label="Manage Users" address="manage-users" />
      <MenuItem label="Memberships" address="memberships" />
    </>
  );
};

export default AdminMenu;
